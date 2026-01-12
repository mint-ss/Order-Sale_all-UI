document.getElementById('loginForm').addEventListener('submit',async function(event) {
    event.preventDefault(); // Prevent the default form submission

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Check if it's desktop view and if the terms checkbox is present/checked
    // let isTermsAccepted = true;
    // const termsCheckbox = document.getElementById('terms');
    // if (termsCheckbox && window.innerWidth >= 768 && !termsCheckbox.checked) {
    //     isTermsAccepted = false;
    // }












    
async function FetchLoginInfo(email,password) {
        let account={email:email,password:password};
        try {
            const res = await fetch('http://38.60.244.108:5000/login-accounts', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(account)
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
























    

        // In a real application, you would send this data to a server:
        
        let loginStatus=await FetchLoginInfo(email,password);
        const {accountRole, message, error, success } = loginStatus;
        if(success===true && accountRole ==="owner"){
        localStorage.setItem('currentUser', JSON.stringify(loginStatus));
        alert(message);
        setTimeout(()=>{
            // admin
            window.location.href='form.html';
            
            // seller
            // window.location.href='POS-setting - Seller/reportUser.html';
        },300);

    // } else if (!isTermsAccepted) {
    //     alert('Please agree to the Terms & Privacy.');
    // }
    }else if(success===true && accountRole==="seller"){
        alert(message);
        setTimeout(()=>{
            // admin
            // window.location.href='dashboard.html';
            
            // seller
            window.location.href='POS-setting - Seller/reportUser.html';
        },300);
    }
    else {
        alert(error);
    }
});

