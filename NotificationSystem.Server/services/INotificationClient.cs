namespace NotificationSystem.Server.services
{
    public interface INotificationClient
    {
        Task ReceiveNotification(string message);
    }
}
