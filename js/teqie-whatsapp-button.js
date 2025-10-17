console.log("TEQIE Loaded...");


const noFooterShopArray = [
  "alishtest.myshopify.com",
  "508f7c-16.myshopify.com",
  "efb3e7-cd.myshopify.com",
  "corclow.myshopify.com",
  "579053-2.myshopify.com",
  "1311ce-ae.myshopify.com",
  "9d693c-54.myshopify.com",
  "6d2d2f-7c.myshopify.com",
  "0c6bdd-cf.myshopify.com",
];
if (window.Shopify && noFooterShopArray.includes(window.Shopify.shop)) {
  // Set the div to invisible
  console.log(" no footer shop ");
  document.getElementById("teqie-footer").style.display = "none";
}

const BASE_URL = "https://whatsapp-button-app-hg4iw.ondigitalocean.app";
// send request with fetch
function sendRequest(endpoint, method = "GET", { body, ...customConfig } = {}) {
  // const headers = {
  //   "Content-Type": "application/json",
  // };
  const config = {
    method: method,
    ...customConfig,
    // headers: {
    //   ...headers,
    //   ...customConfig.headers,
    // },
    mode: "cors"
  };
  if (body) {
    config.body = JSON.stringify(body);
  }
  return window
    .fetch(`${endpoint}`, config)
    .then(async (response) => {
      if (response.ok) {
        return await response.json();
      } else {
        const errorMessage = await response.text();
        return Promise.reject(new Error(errorMessage));
      }
    })
    .catch((err) => console.error(err));
}

function getButton(type, link, colors, agentImage = false, buttonText = "", size) {
  let button = document.createElement("template");

  // if (type == "logoTextButton" && !buttonText) {
  //   return button;
  // }
  
  
  switch (type) {
    case "with-message":
      button.innerHTML = `
      <style>
        .teqie-button {
          background-color: ${colors.background || "#25d366"};
          border-radius: ${size}px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          padding-left: 16px;
          padding-right: 16px;
          padding-top: 10px;
          padding-bottom: 10px;
          text-decoration:none
        }

        .teqie-button-logo {
          margin-right: 8px;
        }

        .teqie-button-text {
          
          color: ${colors.text || "#fff"};
        }

        .teqie-notification-badge {
          margin-top: -4px;
          margin-right: -4px;
        }
      </style>
      
      <a href="${link}" class="teqie-button" target="_blank">
        <svg class="teqie-button-logo" width="${size}" height="${size}" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M27.2071 4.65C24.2143 1.65 20.2286 0 15.9929 0C7.25 0 0.135714 7.11429 0.135714 15.8571C0.135714 18.65 0.864286 21.3786 2.25 23.7857L0 32L8.40714 29.7929C10.7214 31.0571 13.3286 31.7214 15.9857 31.7214H15.9929C24.7286 31.7214 32 24.6071 32 15.8643C32 11.6286 30.2 7.65 27.2071 4.65ZM15.9929 29.05C13.6214 29.05 11.3 28.4143 9.27857 27.2143L8.8 26.9286L3.81429 28.2357L5.14286 23.3714L4.82857 22.8714C3.50714 20.7714 2.81429 18.35 2.81429 15.8571C2.81429 8.59286 8.72857 2.67857 16 2.67857C19.5214 2.67857 22.8286 4.05 25.3143 6.54286C27.8 9.03572 29.3286 12.3429 29.3214 15.8643C29.3214 23.1357 23.2571 29.05 15.9929 29.05ZM23.2214 19.1786C22.8286 18.9786 20.8786 18.0214 20.5143 17.8929C20.15 17.7571 19.8857 17.6929 19.6214 18.0929C19.3571 18.4929 18.6 19.3786 18.3643 19.65C18.1357 19.9143 17.9 19.95 17.5071 19.75C15.1786 18.5857 13.65 17.6714 12.1143 15.0357C11.7071 14.3357 12.5214 14.3857 13.2786 12.8714C13.4071 12.6071 13.3429 12.3786 13.2429 12.1786C13.1429 11.9786 12.35 10.0286 12.0214 9.23571C11.7 8.46429 11.3714 8.57143 11.1286 8.55714C10.9 8.54286 10.6357 8.54286 10.3714 8.54286C10.1071 8.54286 9.67857 8.64286 9.31429 9.03572C8.95 9.43571 7.92857 10.3929 7.92857 12.3429C7.92857 14.2929 9.35 16.1786 9.54286 16.4429C9.74286 16.7071 12.3357 20.7071 16.3143 22.4286C18.8286 23.5143 19.8143 23.6071 21.0714 23.4214C21.8357 23.3071 23.4143 22.4643 23.7429 21.5357C24.0714 20.6071 24.0714 19.8143 23.9714 19.65C23.8786 19.4714 23.6143 19.3714 23.2214 19.1786Z" fill="${colors.icon}"/>
        </svg>
        <div class="teqie-button-text" style="font-size: ${size-16}px">${buttonText}</div>
      </a>`;
      break;
    case "no-message":
      button.innerHTML = `
      <style>
        .teqie-button {
          background-color: ${colors.background || "#25d366"};
          text-decoration: none;
          border-radius: 100%;
          width: ${size+35}px;
          height: ${size+35}px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
      </style>
      
      <a href="${link}" class="teqie-button" target="_blank">
        <svg width="${size}" height="${size}" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M27.2071 4.65C24.2143 1.65 20.2286 0 15.9929 0C7.25 0 0.135714 7.11429 0.135714 15.8571C0.135714 18.65 0.864286 21.3786 2.25 23.7857L0 32L8.40714 29.7929C10.7214 31.0571 13.3286 31.7214 15.9857 31.7214H15.9929C24.7286 31.7214 32 24.6071 32 15.8643C32 11.6286 30.2 7.65 27.2071 4.65ZM15.9929 29.05C13.6214 29.05 11.3 28.4143 9.27857 27.2143L8.8 26.9286L3.81429 28.2357L5.14286 23.3714L4.82857 22.8714C3.50714 20.7714 2.81429 18.35 2.81429 15.8571C2.81429 8.59286 8.72857 2.67857 16 2.67857C19.5214 2.67857 22.8286 4.05 25.3143 6.54286C27.8 9.03572 29.3286 12.3429 29.3214 15.8643C29.3214 23.1357 23.2571 29.05 15.9929 29.05ZM23.2214 19.1786C22.8286 18.9786 20.8786 18.0214 20.5143 17.8929C20.15 17.7571 19.8857 17.6929 19.6214 18.0929C19.3571 18.4929 18.6 19.3786 18.3643 19.65C18.1357 19.9143 17.9 19.95 17.5071 19.75C15.1786 18.5857 13.65 17.6714 12.1143 15.0357C11.7071 14.3357 12.5214 14.3857 13.2786 12.8714C13.4071 12.6071 13.3429 12.3786 13.2429 12.1786C13.1429 11.9786 12.35 10.0286 12.0214 9.23571C11.7 8.46429 11.3714 8.57143 11.1286 8.55714C10.9 8.54286 10.6357 8.54286 10.3714 8.54286C10.1071 8.54286 9.67857 8.64286 9.31429 9.03572C8.95 9.43571 7.92857 10.3929 7.92857 12.3429C7.92857 14.2929 9.35 16.1786 9.54286 16.4429C9.74286 16.7071 12.3357 20.7071 16.3143 22.4286C18.8286 23.5143 19.8143 23.6071 21.0714 23.4214C21.8357 23.3071 23.4143 22.4643 23.7429 21.5357C24.0714 20.6071 24.0714 19.8143 23.9714 19.65C23.8786 19.4714 23.6143 19.3714 23.2214 19.1786Z" fill="${colors.icon}"/>
        </svg>
      </a>`;
      break;
    case "agentCircleButton":
      button.innerHTML = `
      <style>
        .teqie-button {
          border-radius: 100%;
          text-decoration: none;
          width: 64px;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .teqie-button-agent-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 50%;
        }

        .teqie-button-logo {
          width: 10px;
          height: 10px;
          padding: 5px;
          position: absolute;
          bottom: 0;
          right: 0;
          background-color: ${colors.background};
          border-radius: 100%;
        }
      </style>
      
      <a href="${link}" class="teqie-button" target="_blank">
        <img class="teqie-button-agent-image" src="${agentImage}"/>
        <svg class="teqie-button-logo" width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M27.2071 4.65C24.2143 1.65 20.2286 0 15.9929 0C7.25 0 0.135714 7.11429 0.135714 15.8571C0.135714 18.65 0.864286 21.3786 2.25 23.7857L0 32L8.40714 29.7929C10.7214 31.0571 13.3286 31.7214 15.9857 31.7214H15.9929C24.7286 31.7214 32 24.6071 32 15.8643C32 11.6286 30.2 7.65 27.2071 4.65ZM15.9929 29.05C13.6214 29.05 11.3 28.4143 9.27857 27.2143L8.8 26.9286L3.81429 28.2357L5.14286 23.3714L4.82857 22.8714C3.50714 20.7714 2.81429 18.35 2.81429 15.8571C2.81429 8.59286 8.72857 2.67857 16 2.67857C19.5214 2.67857 22.8286 4.05 25.3143 6.54286C27.8 9.03572 29.3286 12.3429 29.3214 15.8643C29.3214 23.1357 23.2571 29.05 15.9929 29.05ZM23.2214 19.1786C22.8286 18.9786 20.8786 18.0214 20.5143 17.8929C20.15 17.7571 19.8857 17.6929 19.6214 18.0929C19.3571 18.4929 18.6 19.3786 18.3643 19.65C18.1357 19.9143 17.9 19.95 17.5071 19.75C15.1786 18.5857 13.65 17.6714 12.1143 15.0357C11.7071 14.3357 12.5214 14.3857 13.2786 12.8714C13.4071 12.6071 13.3429 12.3786 13.2429 12.1786C13.1429 11.9786 12.35 10.0286 12.0214 9.23571C11.7 8.46429 11.3714 8.57143 11.1286 8.55714C10.9 8.54286 10.6357 8.54286 10.3714 8.54286C10.1071 8.54286 9.67857 8.64286 9.31429 9.03572C8.95 9.43571 7.92857 10.3929 7.92857 12.3429C7.92857 14.2929 9.35 16.1786 9.54286 16.4429C9.74286 16.7071 12.3357 20.7071 16.3143 22.4286C18.8286 23.5143 19.8143 23.6071 21.0714 23.4214C21.8357 23.3071 23.4143 22.4643 23.7429 21.5357C24.0714 20.6071 24.0714 19.8143 23.9714 19.65C23.8786 19.4714 23.6143 19.3714 23.2214 19.1786Z" fill="${colors.icon}"/>
        </svg>
      </a>`;

      break;
  }

  return button;
}

function addWhatsAppButton(settings) {
  // Create WhatsApp button
  console.log("Creating Whatsapp Button", settings);
  const whatsappWrapper = document.createElement("div");
  whatsappWrapper.id = "teqie-whatsapp-chat";
  //whatsappWrapper.setAttribute("href", `https://wa.me/${number}`);
  //whatsappWrapper.setAttribute("target", "_blank");
  //whatsappWrapper.setAttribute("rel", "noopener noreferrer");

  //Set WhatsApp button image

  // Append WhatsApp image to the button
  // const whatsappWrapper = document.createElement("div");

  // type, link, colors, agentImage = false, buttonText = "", widgetSize
  var link = `https://wa.me/${settings.phoneNumber}`;
  if(settings.enablePrefill){
    link = link.concat("?text=", encodeURIComponent(settings.prefillText));
  }
  const button = getButton(
    settings.appearance,
   link,
    {
      background: settings.backgroundColor,
      icon: settings.iconColor,
      text: settings.textColor,
    },
    false,
    settings.text,
    settings.widgetSize
  );
  
  whatsappWrapper.appendChild(
    button.content.cloneNode(true)
  );  
  // Style WhatsApp button
  const position = settings.position.split("-");
  whatsappWrapper.style.position = "fixed";
  whatsappWrapper.style[position[0] || 'bottom']= `${settings.marginY}px` || "20px";
  whatsappWrapper.style[position[1] || 'right'] = `${settings.marginX}px` || "20px";
  whatsappWrapper.style.zIndex = "9999";
  whatsappWrapper.style.cursor = "pointer";
  // whatsappWrapper.style.height = "60px";
  // whatsappWrapper.style.width = "60px";

  // Append WhatsApp button to the body
  document.body.appendChild(whatsappWrapper);
}



async function getWhatsappConfig() {
  try {
    const data = await sendRequest(
      `${BASE_URL}/api/widget_config?domain=${window.Shopify?.shop || window.location.host}`,
    );
    console.log("Settings Fetched: ",data.settings);
    return data.settings;
  } catch (err) {
    console.log(err);
  }
}

// Function to check if the stored response has expired
function isResponseExpired(response) {
  var storedResponse = JSON.parse(response);

  // Compare the stored response timestamp with the current time
  var currentTime = Date.now();
  var expirationTime = storedResponse.timestamp + storedResponse.expiration;

  return (!expirationTime || (currentTime > expirationTime));
}

async function showOverlayButton() {
  console.log("Adding TEQIE Whatsapp Button");
  // Check if the overlay should be added based on the stored response
  var overlayResponse = localStorage.getItem("overlayResponse");

  if (overlayResponse === null || isResponseExpired(overlayResponse)
    || 1 // no cache for now ( remove this line later )
  ) {
    // Save the response in localStorage with timestamp and expiration
    var response = await getWhatsappConfig();
    var overlayData = {
      response: response,
      timestamp: Date.now(),
      expiration: 1000 * 60 * 2, // Expiration set to 2 mins (in milliseconds)
    };
    localStorage.setItem("overlayResponse", JSON.stringify(overlayData));

    // Check if the overlay should be added
    if (response) {
      const settings = JSON.parse(response);
      addWhatsAppButton(settings);
    } else {
      console.log("response not enabled", response);
    }
  }
  else{
    const settings = JSON.parse(overlayResponse).response;
    addWhatsAppButton(JSON.parse(settings));
  }
}

// Function to remove the overlay button
function removeOverlayButton() {
  var button = document.querySelector(".overlay-button");
  if (button) {
    button.parentNode.removeChild(button);
  }
  var backInStockButton = document.querySelector(".backInStockButton");
  if (backInStockButton) {
    backInStockButton.parentNode.removeChild(backInStockButton);
  }
}

showOverlayButton();

window.addEventListener("popstate", function () {
  showOverlayButton();
});
