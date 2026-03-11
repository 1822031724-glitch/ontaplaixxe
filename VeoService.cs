using System;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Text;
using System.Text.Json;
using System.Threading.Tasks;

namespace DriverPrep.Services
{
    public class VeoService
    {
        private readonly string _apiKey;
        private readonly HttpClient _httpClient;
        private const string BaseUrl = "https://generativelanguage.googleapis.com/v1beta";

        public VeoService(string apiKey)
        {
            _apiKey = apiKey;
            _httpClient = new HttpClient();
        }

        public async Task<string> GenerateVideoAsync(string base64Image, string prompt, string aspectRatio = "16:9")
        {
            var requestBody = new
            {
                model = "veo-3.1-fast-generate-preview",
                prompt = prompt,
                image = new
                {
                    imageBytes = base64Image,
                    mimeType = "image/png"
                },
                config = new
                {
                    numberOfVideos = 1,
                    resolution = "720p",
                    aspectRatio = aspectRatio
                }
            };

            var json = JsonSerializer.Serialize(requestBody);
            var content = new StringContent(json, Encoding.UTF8, "application/json");

            var response = await _httpClient.PostAsync($"{BaseUrl}/models/veo-3.1-fast-generate-preview:generateVideos?key={_apiKey}", content);
            response.EnsureSuccessStatusCode();

            var responseJson = await response.Content.ReadAsStringAsync();
            using var doc = JsonDocument.Parse(responseJson);
            var operationName = doc.RootElement.GetProperty("name").GetString();

            return await PollOperationAsync(operationName);
        }

        private async Task<string> PollOperationAsync(string operationName)
        {
            while (true)
            {
                await Task.Delay(10000);
                var response = await _httpClient.GetAsync($"{BaseUrl}/{operationName}?key={_apiKey}");
                var responseJson = await response.Content.ReadAsStringAsync();
                
                using var doc = JsonDocument.Parse(responseJson);
                if (doc.RootElement.GetProperty("done").GetBoolean())
                {
                    return doc.RootElement
                        .GetProperty("response")
                        .GetProperty("generatedVideos")[0]
                        .GetProperty("video")
                        .GetProperty("uri")
                        .GetString();
                }
            }
        }

        public async Task<byte[]> DownloadVideoAsync(string uri)
        {
            var request = new HttpRequestMessage(HttpMethod.Get, uri);
            request.Headers.Add("x-goog-api-key", _apiKey);
            
            var response = await _httpClient.SendAsync(request);
            response.EnsureSuccessStatusCode();
            
            return await response.Content.ReadAsByteArrayAsync();
        }
    }
}
