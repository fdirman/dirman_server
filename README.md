# dirman_server

## ESP-IDF

### app_main() consists of these steps:
<p>
    <ul>
        <li>
            <b>nvs_flash_init</b><br>
            <ul>
            <li>Non-volatile storage (NVS) uses a portion of main flash memory through the esp_partition API.</li>
            <li>This function is used to initialize the default NVS partition (the one labeled as "nvs" in the partititon table).</li>
            </ul>
        </li>
        <li>
            <b>esp_netif_init</b><br>
            <ul>
            <li>ESP-NETIF library provides an abstraction layer for the application on top of the TCP/IP stack.</li>
            <li>The APIs it provides are thread safe, even if the underlying TCP/IP stack APIs are not.</li>
            <li>ESP-IDF currently implements ESP-NETIF for the lwIP TCP/IP stack only.</li>
            <li>This function initializes the underlying TCP/IP stack.</li>
            </ul>
        </li>
        <li>
            <b>esp_event_loop_create_default</b><br>
            <ul>
            <li>Events are occurrences of note.</li>
            <li>For example, for Wi-Fi, a successful connection to the access point may be an event.</li>
            <li>Event loops are the vehicle by which events get posted by event sources and handled by event handler functions.</li>
            <li>The default event loop is a special type of loop used for system events (Wi-Fi events for ex.).</li>
            <li>The handle for this loop is hidden from the user.</li>
            <li>The creation, deletion, handler registration/unregistration and posting of events is done through a variant of the APIs for user event loops.</li>
            </ul>
        </li>
    </ul>
</p>
