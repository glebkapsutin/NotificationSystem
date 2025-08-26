using NotificationSystem.Server.Hubs;
using Microsoft.AspNetCore.Builder;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;

var builder = WebApplication.CreateBuilder(args);

// Явно укажем URL-ы, которые будет слушать Kestrel (HTTP и HTTPS)
builder.WebHost.UseUrls("http://localhost:5137;https://localhost:7052");

// Добавляем кэш Redis (опционально для будущих задач)
builder.Services.AddStackExchangeRedisCache(options =>
{
    var connection = builder.Configuration.GetConnectionString("Redis");
    options.Configuration = connection;
});

// Поддержка контроллеров API
builder.Services.AddControllers();

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.WithOrigins("https://localhost:61331")
              .AllowAnyMethod()
              .AllowAnyHeader()
              .AllowCredentials();
    });
});
builder.Services.AddSignalR();
var app = builder.Build();
app.UseRouting();
app.UseCors();
app.MapControllers();
app.MapHub<NotificationHub>("/notificationHub");
app.Run();