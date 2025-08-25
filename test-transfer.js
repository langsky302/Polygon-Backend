const axios = require("axios");

// Thay bằng địa chỉ ví muốn nhận và số lượng token
const recipientAddress = "0xAe909F999CE1334eD02d40f0Afb883A967B03DEA";
const amountToSend = 1; // Số XFI (giống ETH format)

async function testTransfer() {
  try {
    const response = await axios.post("http://localhost:3000/transfer", {
      to: recipientAddress,
      amount: amountToSend,
    });

    console.log("✅ Transfer successful!");
    console.log("Transaction Hash:", response.data.txHash);
  } catch (error) {
    console.error("❌ Transfer failed:", error.response?.data || error.message);
  }
}

testTransfer();
