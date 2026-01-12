document.addEventListener('DOMContentLoaded', () => {

    // 1. Tab Switching Functionality
    // const tabButtons = document.querySelectorAll('.tab-button');
    // const tableContents = document.querySelectorAll('.table-content');

    // tabButtons.forEach(button => {
    //     button.addEventListener('click', () => {
    //         const targetTab = button.dataset.tab;

    //         // Deactivate all buttons and content
    //         tabButtons.forEach(btn => btn.classList.remove('active'));
    //         tableContents.forEach(content => content.classList.remove('active'));

    //         // Activate the clicked button and its corresponding content
    //         button.classList.add('active');
    //         document.getElementById(targetTab).classList.add('active');
    //     });
    // });



    
    // add current account username

    const uiUsername=document.getElementById('username');
    console.log("BEFORE: username in dashboard : "+uiUsername.innerHTML);
    const userString = localStorage.getItem('currentUser');

    // JSON Object အဖြစ် ပြန်ပြောင်းပါ
    if (userString) {
    const user = JSON.parse(userString);
    console.log('Username:', user.accountRole);
    console.log('User Role:', user.username);
    console.log('User Role:', user.accountId);
    uiUsername.innerHTML=user.accountName;
    console.log("AFTER: username in dashboard : "+uiUsername.innerHTML);
   } 



    // 2. Mobile Navigation Toggle (Hamburger Menu)
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileNavMenu = document.getElementById('mobileNavMenu');

    menuToggle.addEventListener('click', () => {
        // Toggle the visibility class
        mobileNavMenu.classList.toggle('visible');
    });


    // 3. Close mobile menu when a link is clicked or screen is resized
    const navLinks = mobileNavMenu.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileNavMenu.classList.remove('visible');
        });
    });

    // Close mobile menu on desktop/tablet view
    window.addEventListener('resize', () => {
        if (window.innerWidth >= 768) {
            mobileNavMenu.classList.remove('visible');
        }
    });

});


document.addEventListener('DOMContentLoaded', function() {
    const tabs = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');

    // --- 1. Tab Switching Functionality ---
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetTab = tab.getAttribute('data-tab');

            // Deactivate all buttons and contents
            tabs.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            // Activate the clicked button and target content
            tab.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
    







//=========================== Get Items ================================

    let itemLists = [];
    const toItems=document.getElementById('toItems');
    const esItems=document.getElementById('esItems');
    async function FetchItemLists() {
        try {
            const res = await fetch('http://38.60.244.108:5000/products', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            const result = await res.json();
            console.log('History data:', result);
            if (!res.ok) {
                console.error('Server error:', res.status, result);
            }
            let items= [];
            // result.forEach(r => {
            //     items.push(r.name);
            // });
            items=result;
            return items;
        } catch (err) {
            console.error('Network/fetch error:', err);
            alert('Network error: ' + err.message);
        }
    }

    // ---------------------

    async function initItems() {
        try {
            const fetched = await FetchItemLists();
            itemLists = fetched || [];
            updateDatalists(itemLists);

        } catch (err) {
            console.error('Failed to fetch categories during init:', err);
            itemLists = [];
        }

        // Call the DOM update function defined later

        console.log("items : " + itemLists);
    }
    initItems();
    
    //---------------------

    function updateDatalists(itemsLists) {
        // Clear existing options
        toItems.innerHTML = '';
        esItems.innerHTML = '';
    itemsLists.forEach(item => {
        // Create a new <option> element
        let option = document.createElement('option');

        // Set the value of the option
        option.value = item.name;
        // Optionally, if you were targeting a <select> element, you would set the text content
        // option.textContent = item;

        // Append the new <option> to the parent element (esItems or toItems)
        toItems.appendChild(option.cloneNode(true));
        esItems.appendChild(option);
    });
console.log(`Datalists updated with ${itemsLists.length} items.`);
}



//=========================== End Get Items ================================


//=========================== Get Shops ================================

    let shopLists = [];
    const toShops=document.getElementById('toShops');
    const esShops=document.getElementById('esShops');
    async function FetchShopLists() {
        try {
            const res = await fetch('http://38.60.244.108:5000/shops', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            const result = await res.json();
            console.log('History data:', result);
            if (!res.ok) {
                console.error('Server error:', res.status, result);
            }
            let shops= [];

            // result.forEach(r => {
            //     shops.push(r.name);
            // });
            shops=result;
            
            return shops;

        } catch (err) {
            console.error('Network/fetch error:', err);
            alert('Network error: ' + err.message);
        }
    }

    // ---------------------

    async function initShops() {
        try {
            const fetched = await FetchShopLists();
            shopLists = fetched || [];
            updateShopDatalists(shopLists);

        } catch (err) {
            console.error('Failed to fetch categories during init:', err);
            shopLists = [];
        }

        // Call the DOM update function defined later

        console.log("shops : " + shopLists);
    }
    initShops();
    
    //---------------------

    function updateShopDatalists(shopLists) {
        // Clear existing options
        toShops.innerHTML = '';
        esShops.innerHTML = '';
    shopLists.forEach(shop => {
        // Create a new <option> element
        let option = document.createElement('option');

        // Set the value of the option
        option.value = shop.name;
        // Optionally, if you were targeting a <select> element, you would set the text content
        // option.textContent = item;

        // Append the new <option> to the parent element (esItems or toItems)
        toShops.appendChild(option.cloneNode(true));
        esShops.appendChild(option);
    });
console.log(`Datalists updated with ${shopLists.length} shops.`);
}

//=========================== End Get Shops ================================



//=========================== Apply to form ================================

const esShopName=document.getElementById('esShopName');
const esItem=document.getElementById('esItem');
const esQty=document.getElementById('esQty');
const esPhone=document.getElementById('esPhone');
const esAddress=document.getElementById('esAddress');
const esPrice=document.getElementById('esPrice');
esShopName.addEventListener('change', function() {
    let esShopsTextBox=esShopName.value.trim();

    console.log("heehee: "+esShopsTextBox);
    // if(esShopsTextBox =='who'){
    //    esPhone.value='0969696969';
    //    esAddress.value='fly me to the moon';
    //    }
    shopLists.forEach(shop => {
       if(esShopsTextBox===shop.name){
       esPhone.value=shop.phone;
       esAddress.value=shop.address;
       }
    });

});
esItem.addEventListener('change', function() {
    let esItemsTextBox=esItem.value.trim();
    let esQtyNumber=parseInt(esQty.value);
    console.log("es item selected: "+esItemsTextBox);
    itemLists.forEach(item => {
       if(esItemsTextBox===item.name){
       esPrice.value=esQtyNumber*parseFloat(item.price).toFixed(2);
       console.log("price: "+esQtyNumber*parseFloat(item.price).toFixed(2));
       }
    });
});
esQty.addEventListener('change', function() {
    let esQtyNumber=parseInt(esQty.value);
    let esPriceNumber=0;
    let esItemsTextBox=esItem.value.trim();
    itemLists.forEach(item => {
    if(esItemsTextBox===item.name){
       esPriceNumber=parseFloat(item.price);}  
    });   
    let totalPrice=esQtyNumber * esPriceNumber;
    esPrice.value=totalPrice.toFixed(2);
    console.log("total price: "+totalPrice);
});


const toShopName=document.getElementById('toShopName');
const toItem=document.getElementById('toItem');
const toQty=document.getElementById('toQty');
const toPhone=document.getElementById('toPhone');
const toAddress=document.getElementById('toAddress');
const toPrice=document.getElementById('toPrice');
toShopName.addEventListener('change', function() {
    let toShopsTextBox=toShopName.value.trim();
    console.log("heehee: "+toShopsTextBox);
    // if(toShopsTextBox ==='who'){
    //    toPhone.value='0969696969';
    //    toAddress.value='fly me to the moon';
    //    }
    shopLists.forEach(shop => {
       if(toShopsTextBox===shop.name){
       toPhone.value=shop.phone;
       toAddress.value=shop.address;
    //    console.log("phone: "+shop.phone);
    //    console.log("address: "+shop.address);
       }
    });
});
toItem.addEventListener('change', function() {
    let toItemsTextBox=toItem.value.trim();
    let toQtyNumber=parseInt(toQty.value);
    console.log("to item selected: "+toItemsTextBox);
    itemLists.forEach(item => {
       if(toItemsTextBox===item.name){
       toPrice.value=toQtyNumber*parseFloat(item.price).toFixed(2);
       console.log("price: "+toQtyNumber*parseFloat(item.price).toFixed(2));
       }
    });
});
toQty.addEventListener('change', function() {
    let toQtyNumber=parseInt(toQty.value);
    let toPriceNumber=0;
    let toItemsTextBox=toItem.value.trim();
    itemLists.forEach(item => {
    if(toItemsTextBox===item.name){
       toPriceNumber=parseFloat(item.price);}  
    });   
    let totalPrice=toQtyNumber * toPriceNumber;
    toPrice.value=totalPrice.toFixed(2);
    console.log("total price: "+totalPrice);
});
    
     

//=========================== End Apply to Form ================================




//=========================== Get Order Lists ================================

    let orderLists = [];
    async function FetchOrderLists() {
        const userString = localStorage.getItem('currentUser');
        const user = JSON.parse(userString);
        try {
            const res = await fetch(`http://38.60.244.108:5000/orders/${user.accountId}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            const result = await res.json();
            console.log('History data:', result);
            if (!res.ok) {
                console.error('Server error:', res.status, result);
            }
            let orders= [];

            orders=result;
            
            return orders;

        } catch (err) {
            console.error('Network/fetch error:', err);
            alert('Network error: ' + err.message);
        }
    }

    // ---------------------

    async function initOrders() {
        try {
            const fetched = await FetchOrderLists();
            orderLists = fetched || [];
            updateOrderDatalists(orderLists);

        } catch (err) {
            console.error('Failed to fetch categories during init:', err);
            orderLists = [];
        }

        // Call the DOM update function defined later

        console.log("orders : " + orderLists);
    }
    // setInterval(()=>{
    //      initOrders();},3000);
   
    
    //---------------------
    
    function updateOrderDatalists(orderLists) {
    const toTableBody = document.querySelector('#todayOrderData .table-body'); 
    let esRowCount = esTableBody.querySelectorAll('tr').length; // Start row count from existing rows

    // Clear existing rows
    toTableBody.innerHTML = '';
    // toRowCount=0;

    orderLists.forEach((order ,index)=> {
       // Add new row to table
        const newRow = toTableBody.insertRow();
        newRow.innerHTML = `
            <td>${++index}</td>
            <td>${order.shop_name}</td>
            <td>${order.item}</td>
            <td>${order.quantity}</td>
            <td>${order.unit}</td>
            <td>${order.price}</td>
            <td>${order.date}</td>
            <td>${order.address}</td>
            <td>${order.phone}</td>
            <td>${order.remark}</td>
          
        `;
    });
console.log(`Datalists updated with ${orderLists.length} orders.`);
}

//=========================== End Order Lists ================================

//=========================== Form Submission Logic ================================

async function FormOrderInfo(shop_name,seller_id,item,quantity,unit,price,date,phone,address,remark) {
        let toOrderInfo={shop_name:shop_name,seller_id:seller_id,item:item,quantity:quantity,unit:unit,price:price,date:date,phone:phone,address:address,remark:remark};
        try {
            const res = await fetch('http://38.60.244.108:5000/orders', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(toOrderInfo)
            });
            const result = await res.json();
            console.log('Response status:', res.status);
            console.log('response message:', result.message);
            return result;
        } catch (err) {
            console.error('Network/fetch error:', err);
            // alert('Network error: ' + err.message);
        }
    }

//=========================== End Form Submission Logic ================================








    // --- 2. Exclusive Sales Form Logic ---
    const esConfirmBtn = document.getElementById('esConfirmBtn');
    const esResetBtn = document.getElementById('esResetBtn');
    const esTableBody = document.querySelector('#exclusiveSalesData .table-body');
    const esFormInputs = {
        shopName: document.getElementById('esShopName'),
        item: document.getElementById('esItem'),
        qty: document.getElementById('esQty'),
        unit: document.getElementById('esUnit'),
        price: document.getElementById('esPrice'),
        phone: document.getElementById('esPhone'),
        address: document.getElementById('esAddress'),
        remark: document.getElementById('esRemark')
    };
    
    let esRowCount = esTableBody.querySelectorAll('tr').length; // Start row count from existing rows

    esConfirmBtn.addEventListener('click', () => {
        const data = collectFormData(esFormInputs);
        if (!data) return;

        esRowCount++;
        
        // Add new row to table
        const newRow = esTableBody.insertRow();
        newRow.innerHTML = `
            <td>${esRowCount}</td>
            <td>${data.shopName}</td>
            <td>${data.item}</td>
            <td>${data.qty}</td>
            <td>${data.unit}</td>
            <td>${data.price}</td>
            <td>${data.address}</td>
            <td>${data.phone}</td>
            <td>${data.remark}</td>
          
        `;
        
        // Clear inputs after confirming
        resetFormInputs(esFormInputs);
        
        // Scroll to new row (simulated for vertical scroll)
        esTableBody.parentElement.parentElement.scrollTop = esTableBody.parentElement.parentElement.scrollHeight;
    });

    esResetBtn.addEventListener('click', () => {
        resetFormInputs(esFormInputs);
    });
    






    // --- 3. Today Order Form Logic ---
    const toConfirmBtn = document.getElementById('toConfirmBtn');
    const toResetBtn = document.getElementById('toResetBtn');
    const toTableBody = document.querySelector('#todayOrderData .table-body');
    const toFormInputs = {
        shopName: document.getElementById('toShopName'),
        item: document.getElementById('toItem'),
        qty: document.getElementById('toQty'),
        unit: document.getElementById('toUnit'),
        price: document.getElementById('toPrice'),
        date: document.getElementById('toDate'), // Date instead of Price
        phone: document.getElementById('toPhone'),
        address: document.getElementById('toAddress'),
        remark: document.getElementById('toRemark')
    };
    
    let toRowCount = toTableBody.querySelectorAll('tr').length;

    toConfirmBtn.addEventListener('click', async() => {
        const data = collectFormData(toFormInputs);
        if (!data) return;

        toRowCount++;
        const userString = localStorage.getItem('currentUser');
        const user = JSON.parse(userString);
        // Add new row to table
        const newRow = toTableBody.insertRow();
        newRow.innerHTML = `
            <td>${toRowCount}</td>
            <td>${user.accountId}</td>
            <td>${data.shopName}</td>
            <td>${data.item}</td>
            <td>${data.qty}</td>
            <td>${data.unit}</td>
            <td>${data.price}</td>
            <td>${data.date}</td>
            <td>${data.address}</td> 
            <td>${data.phone}</td>
            <td>${data.remark}</td>
        `;

    

        try{
        await FormOrderInfo(data.shopName,user.accountId,data.item,data.qty,data.unit,data.price,data.date,data.address,data.phone,data.remark)
        await initOrders();
        }catch(err){
            console.error('Error submitting order info:', err);
        }
        // Clear inputs after confirming
        resetFormInputs(toFormInputs);
        
        // Scroll to new row (simulated for vertical scroll)
        toTableBody.parentElement.parentElement.scrollTop = toTableBody.parentElement.parentElement.scrollHeight;
    });

    toResetBtn.addEventListener('click', () => {
        resetFormInputs(toFormInputs);
    });

    // --- Shared Utility Functions ---
    
    function collectFormData(inputs) {
        let isValid = true;
        const data = {};
        
        // Basic Check for all fields (excluding Price/Date for simplicity in this example)
        for (const key in inputs) {
            const value = inputs[key].value.trim();
            data[key] = value;
            
            // Simple validation: Ensure core fields are not empty
            if (key !== 'remark' && !value) {
                isValid = false;
                inputs[key].style.border = '1px solid red'; // Highlight error
            } else {
                inputs[key].style.border = '1px solid #ccc';
            }
        }
        
        if (!isValid) {
            alert('Please fill in all required fields.');
            return null;
        }
        return data;
    }
    
    function resetFormInputs(inputs) {
        inputs.shopName.value = '';
        inputs.item.value = '';
        inputs.qty.value = '1';
        inputs.unit.value = inputs.unit.options[0].value; // Reset to first unit option
        inputs.remark.value = '';
        
        if (inputs.price) inputs.price.value = '0';
        if (inputs.date) inputs.date.value = '';
        
        // Clear red borders if any
        for (const key in inputs) {
            inputs[key].style.border = '1px solid #ccc';
        }
    }
});









// logout modal function js
const logoutModal = document.getElementById('logoutModal');
const logoutConfirmBtn = document.getElementById('logoutConfirmBtn');
const cancelBtn = document.getElementById('cancelBtn');

// 1. Anchor Tag ကို နှိပ်တဲ့အခါ အလုပ်လုပ်မယ့် Function
function showLogoutModal(event) {
    // <a> tag ရဲ့ မူလလုပ်ဆောင်ချက် (page ကိုပြောင်းတာ) ကို အရင်ဆုံး တားဆီးထားမယ်။
    event.preventDefault(); 
    
    // Modal ကို မျက်နှာပြင်ပေါ် ပြသဖို့
    logoutModal.style.display = 'flex';
    // CSS Transition လှလှလေး ပေါ်လာဖို့ 'active' class ကို ဖြည့်လိုက်တာ။ (အပေါ်က CSS ကိုကြည့်ပါ)
    setTimeout(() => {
        logoutModal.classList.add('active');
    }, 10); 

    // <a> tag မှာ ပါတဲ့ href တန်ဖိုးကို ယူထားမယ် (e.g. "index.html")
    const targetUrl = event.currentTarget.href;

    // Log Out ခလုတ်ကို နှိပ်တဲ့အခါ ဘယ်ကိုသွားရမလဲဆိုတာ မှတ်ထားဖို့
    logoutConfirmBtn.onclick = function() {
        // Modal ကို ပိတ်မယ်
        closeLogoutModal();
        // Log Out လုပ်ပြီးနောက် သတ်မှတ်ထားတဲ့ Link ကို သွားမယ်
        window.location.href = targetUrl;
        
        // *မှတ်ချက်: ဒီနေရာမှာ Server side Log out API ကို ခေါ်ဆိုပြီးမှ Redirect လုပ်သင့်ပါတယ်။
        // ဥပမာ- callLogoutAPI().then(() => { window.location.href = targetUrl; });
    };

    // return false; (or  event.preventDefault(); same behavior), ကိုပြန်ပေးရင် <a> tag ရဲ့ href ကို လုံးဝ မသွားစေတော့ပါ။
    return false; 
}

// 2. Modal ကို ပိတ်တဲ့ Function
function closeLogoutModal() {
    logoutModal.classList.remove('active');
    // Animation ပြီးအောင် စောင့်ပြီးမှ display ကို none လုပ်မယ်
    setTimeout(() => {
        logoutModal.style.display = 'none';
    }, 300); 
}


// 3. Cancel ခလုတ်နှိပ်ခြင်း (Event Listener)
cancelBtn.addEventListener('click', closeLogoutModal);

// 4. Modal အပြင်ဘက်ကို နှိပ်ရင် ပိတ်စေဖို့ (Event Listener)
logoutModal.addEventListener('click', (e) => {
    // နှိပ်တဲ့နေရာက modal-overlay ကိုယ်တိုင်ဟုတ်လား စစ်ကြည့်မယ်
    if (e.target.id === 'logoutModal') {
        closeLogoutModal();
    }
});
