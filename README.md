# dirman_server

## ESP-IDF

### <ins>Establishing Wi-Fi or Ethernet Connection</ins>
When developing real applications, this helper function example_coonect() needs to be replaced with full Wi-Fi / Ethernet connection handling code.<br>
This code needs to handle timeouts, and gracefully handle various error conditions.<br>
Such code:<br>
<ul>
<li>
<b>Wi-Fi</b> (Station / softAP):<br>
https://github.com/espressif/esp-idf/tree/master/examples/wifi/getting_started
</li>
<li>
<b>Ethernet:</b><br>
https://github.com/espressif/esp-idf/tree/master/examples/ethernet/basic
</li>
</ul>

### <ins>HTTP Websocket Server</ins>
For now, we handle only one client.<br>
For later:<br>
How to handle multiple clients from the server:<br>
https://github.com/espressif/esp-idf/tree/master/examples/protocols/https_server/wss_server

### <ins>app_main() consists of these steps:</ins>
<p>
    <ul>
        <li>
            <b>nvs_flash_init</b><br>
            <ul>
            <li>Non-volatile storage (NVS) uses a portion of main flash memory through the esp_partition API.</li>
            <li>This function is used to initialize the default NVS partition (the one labeled as "nvs" in the partititon table).</li>
            </ul>
        </li>
        <p></p>
        <li>
            <b>esp_netif_init</b><br>
            <ul>
            <li>ESP-NETIF library provides an abstraction layer for the application on top of the TCP/IP stack.</li>
            <li>The APIs it provides are thread safe, even if the underlying TCP/IP stack APIs are not.</li>
            <li>ESP-IDF currently implements ESP-NETIF for the lwIP TCP/IP stack only.</li>
            <li>This function initializes the underlying TCP/IP stack.</li>
            </ul>
        </li>
        <p></p>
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
        <li>
            <b>initialise_mdns</b><br>
            <ul>
            <li><b>mdns_init:</b> Initialize mDNS on given interface.</li>
            <li>The IP address of an IoT device may vary from time to time, so it’s impracticable to hard code the IP address in the webpage.<br>In this example, we use the mDNS to parse the domain name esp-home.local, so that we can alway get access to the web server by this URL no matter what the real IP address behind it.</li>
            <li><b>mdns_hostname_set</b></li>
            <li><b>mdns_instance_name_set</b></li>
            <li>
            <b>Service txt data</b> (mdns_text_item_t):<br>
            {variable, value} array of strings, to define properties for your service
            </li>
            <li><b>mdns_service_add:</b><br>
            instance name,<br>
            service type (e.g. http),<br>
            service protocol (e.g. tcp),<br>
            service port (e.g. 80),<br>
            string array of txt data (defined above),<br>
            nr. of items in txt data
            </li>
            </ul>
        </li>
        <li>
            <b>netbiosns_init</b><br>
            NetBIOS name server responds to name queries for a configurable name.<br>
            This function initalizes the netbios responder.
        </li>
        <li>
            <b>netbiosns_set_name</b><br>
            To set NetBIOS name of lwip device.<br>
            lwIP = Lightweight IP Stack
        </li>
    </ul>
</p>
