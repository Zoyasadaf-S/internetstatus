window.addEventListener("load",checknetconnection);
// window is an object and checknetconnection is function

function checknetconnection(){
    const statuscheck = document.getElementById('statuscheck');
    const ipaddresstext = document.getElementById('ipaddresstext');
    const networkstrengthtext = document.getElementById('networkstrengthtext');

    statuscheck.textContent="Checking....";

    if(navigator.onLine){
        fetch('https://api.ipify.org?format=json')
        .then((response)=> response.json())
        .then((data)=> {
            ipaddresstext.textContent=data.ip;
            statuscheck.textContent="Connected";
            
            const connection = navigator.connection;
            const networkstrength = connection?connection.downlink +"Mbps" : "Unknown";
            networkstrengthtext.textContent = networkstrength;

        })
        .catch(()=>{
            statuscheck.textContent("Disconnected..")  
            ipaddresstext.textContent("--")
            networkstrengthtext.textContent("--")

        })
    }else{
        statuscheck.textContent("Disconnected..")  
        ipaddresstext.textContent("--")
        networkstrengthtext.textContent("--")
        }
    
    
}