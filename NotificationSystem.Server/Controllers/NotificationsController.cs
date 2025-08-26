using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.SignalR;
using NotificationSystem.Server.Hubs;
using NotificationSystem.Server.services;
using System.Collections.Specialized;
namespace NotificationSystem.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class NotificationsController : ControllerBase
    {
        private readonly  IHubContext<NotificationHub , INotificationClient> _hubContext;

        public NotificationsController(IHubContext<NotificationHub, INotificationClient> hubContext)
        {
            _hubContext = hubContext;
        }
        [HttpPost]
        public async Task<IActionResult> Notify([FromBody] string message)
        {
            await _hubContext.Clients.All.ReceiveNotification(message);
            return Ok(new {Message = "Sent!"});
        }
    }
}
