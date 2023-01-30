# dirman_server

## ESP-IDF

### app_main() consists of these steps:
<p>
    <ul>
        <li>
            <b>nvs_flash_init</b><br>
            Non-volatile storage (NVS) uses a portion of main flash memory through the esp_partition API.<br>
            This function is used to initialize the default NVS partition (the one labeled as "nvs" in the partititon table).
        </li>
        <li>
            <b>esp_netif_init</b><br>
            ESP-NETIF library provides an abstraction layer for the application on top of the TCP/IP stack.<br>
            The APIs it provides are thread safe, even if the underlying TCP/IP stack APIs are not.<br>
            ESP-IDF currently implements ESP-NETIF for the lwIP TCP/IP stack only.<br>
            This function initializes the underlying TCP/IP stack.
        </li>
        <li>
            <b>esp_event_loop_create_default</b><br>
            Events are occurrences of note.<br>
            For example, for Wi-Fi, a successful connection to the access point may be an event.<br>
            Event loops are the vehicle by which events get posted by event sources and handled by event handler functions.<br>
            The default event loop is a special type of loop used for system events (Wi-Fi events for ex.).<br>
            The handle for this loop is hidden from the user.<br>
            The creation, deletion, handler registration/unregistration and posting of events is done through a variant of the APIs for user event loops.

        </li>
    </ul>
</p>
