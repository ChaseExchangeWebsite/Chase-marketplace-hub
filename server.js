const express = require('express');
const app = express();
app.use(express.json()); // Allows our server to read data packages sent by the bank gateway

// This acts as a temporary mini-database directly on your phone memory
let userWallet = {
    balance: 4500.00,
    accountNumber: "9920184711",
    bankName: "Moniepoint Bank"
};

// 1. ENDPOINT: Tells your frontend screen what the current balance and bank details are
app.get('/api/wallet-status', (req, res) => {
    res.json(userWallet);
});

// 2. WEBHOOK ENDPOINT: Listens for automated bank transfers from the payment provider
// When a customer pays, Monnify/Flutterwave triggers this URL instantly
app.post('/api/bank-webhook', (req, res) => {
    const data = req.body;

    // Check if the bank transfer transaction was successful
    if (data.status === 'success' || data.event === 'charge.success') {
        const amountReceived = data.amount; // The amount of Naira the customer transferred
        
        // Add the deposit directly into the user's wallet balance
        userWallet.balance += amountReceived;
        
        console.log(`[ALERT] Bank Transfer Received! Added ₦${amountReceived} to wallet.`);
        
        // Reply back to the bank system that the payment was recorded successfully
        return res.status(200).send('Wallet Updated Successfully');
    }
    
    res.status(400).send('Invalid transaction details');
});

// Start our backend program running locally on your Android phone on port 5000
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`\n🚀 Chase Market Hub Backend is now running live on your phone!`);
    console.log(`Listening on local web port: http://localhost:${PORT}\n`);
});
