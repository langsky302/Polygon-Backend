require("dotenv").config();
const express = require("express");
const { JsonRpcProvider, Wallet, parseEther } = require("ethers");

const app = express();
app.use(express.json());

const cors = require("cors");
app.use(cors());

// Khởi tạo provider + wallet
const provider = new JsonRpcProvider(process.env.RPC_URL);
const wallet = new Wallet(process.env.PRIVATE_KEY, provider);

app.post("/transfer", async (req, res) => {
  const { to, amount } = req.body;

  if (!to || !amount) {
    return res.status(400).json({ error: 'Missing "to" or "amount"' });
  }

  try {
    const tx = await wallet.sendTransaction({
      to,
      value: parseEther(amount.toString()),
    });

    console.log(`🚀 Sending ${amount} XFI to ${to}... TX: ${tx.hash}`);
    await tx.wait();

    return res.json({ status: "success", txHash: tx.hash });
  } catch (error) {
    console.error("❌ Transfer failed:", error);
    return res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
