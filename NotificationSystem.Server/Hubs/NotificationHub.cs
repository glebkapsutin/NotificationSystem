using Microsoft.AspNetCore.SignalR;
using NotificationSystem.Server.services;

namespace NotificationSystem.Server.Hubs
{
    public class NotificationHub : Hub<INotificationClient>
    {
        public async Task SendNotification(string message)
        {
            // Отправляем тестовое сообщение обратно текущему клиенту
            await Clients.All.ReceiveNotification(message);
        }
    }
}
