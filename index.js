const inputString = `mikerios474@gmail.com:WGCb4T6P?*N2ky- | EmailVerified = Yes ✔️ | CreatedAt = 11/16/2019 3:27:47 PM | Name = Mikerios | MaxProfile = 5 | TotalProfile = 1 | Country = Honduras 🇭🇳 | MaxStream = 1 | Plan = ⟪FAN MEMBER⟫ | Source = google-play | PlanType = channel | PlanPrice = 0 | Cycle = P1M | RenewAt = 2026-04-12 | RemainingDays = 1 Days | ConnectedDevices = 13 |
jame99526@gmail.com:12345678ab$ | EmailVerified = No ❌ | CreatedAt = 1/28/2026 6:20:27 AM | Name = Jame | MaxProfile = 5 | TotalProfile = 1 | Country = Canada 🇨🇦 | MaxStream = 1 | Plan = ⟪FAN MEMBER⟫ | Source = itunes | PlanType = channel | PlanPrice = 0 | Cycle = P1M | RenewAt = 2026-05-04 | RemainingDays = 23 Days | ConnectedDevices = 14 |
jonahernandezv@gmail.com:Jhernandezk9 | EmailVerified = Yes ✔️ | CreatedAt = 6/14/2021 5:17:14 PM | Name = Jonahernandezv | MaxProfile = 5 | TotalProfile = 2 | Country = Chile 🇨🇱 | MaxStream = 4 | Plan = ⟪MEGA FAN MEMBER⟫ | Source = google-play | PlanType = bundle | PlanPrice = 0 | Cycle = P1M | RenewAt = 2026-05-05 | RemainingDays = 24 Days | ConnectedDevices = 20 |
rozzyennfer@gmail.com:Rlkwepoqcgw.311012 | EmailVerified = Yes ✔️ | CreatedAt = 2/22/2026 11:59:56 PM | Name = Rozzyennfer | MaxProfile = 5 | TotalProfile = 1 | Country = Paraguay 🇵🇾 | MaxStream = 1 | Plan = ⟪FAN MEMBER⟫ | PaymentMethod = credit_card | Source = google-play | PaymentInfo = Mastercard ending in 7079 | PaymentStatus = verified | CardExpiry = 6/2030 | PlanType = channel | PlanPrice = 0 | Cycle = P1M | RenewAt = 2026-04-25 | RemainingDays = 14 Days | ConnectedDevices = 2 |`;

// Split into lines and filter out empty lines
const lines = inputString.trim().split('\n').filter(line => line.trim());

// Extract only the email:password part from each line
const credentialsArray = lines.map(line => {
    // Split at the first space that comes after the password
    const firstPipeIndex = line.indexOf(' |');
    if (firstPipeIndex !== -1) {
        return line.substring(0, firstPipeIndex);
    }
    return line;
});

// Create JSON object with credentials key
const jsonOutput = JSON.stringify({ credentials: credentialsArray }, null, 2);

console.log(jsonOutput);

// Optional: Save to file
const fs = require('fs');
fs.writeFileSync('output.json', jsonOutput);
console.log('\n✅ JSON saved to output.json');
