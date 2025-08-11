# 🎯 **Media.net Implementation Guide for Durrah Clinic**

## **Step 1: Sign Up for Media.net**

### 1.1 Create Media.net Account
1. **Visit Media.net**: Go to [https://www.media.net/](https://www.media.net/)
2. **Click "Sign Up"** or **"Get Started"**
3. **Fill in your details**:
   - **Email**: Your email address
   - **Password**: Create a strong password
   - **Website URL**: Use one of these options:
     - **Option A**: Your actual domain (if you have one)
     - **Option B**: A free hosting service URL (see alternatives below)
     - **Option C**: Use a placeholder URL and update later
   - **Content Category**: Select **"Healthcare/Medical"**
   - **Traffic Source**: Select **"Desktop Application"**
   - **App Name**: "Durrah Clinic Management System"
   - **Description**: "Medical practice management software for healthcare professionals"

### 1.2 URL Solutions for Media.net Signup

#### **Option A: Use Your Actual Domain**
If you have a real domain for your app:
- Use: `https://yourdomain.com`
- Example: `https://durrah-clinic.com`

#### **Option B: Use Free Hosting Service**
1. **GitHub Pages** (Recommended):
   - Create a GitHub repository
   - Upload your app files
   - Enable GitHub Pages
   - Use: `https://yourusername.github.io/repository-name`

2. **Netlify** (Free):
   - Go to [netlify.com](https://netlify.com)
   - Sign up with GitHub
   - Deploy your app
   - Use: `https://your-app-name.netlify.app`

3. **Vercel** (Free):
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub
   - Deploy your app
   - Use: `https://your-app-name.vercel.app`

#### **Option C: Use a Placeholder URL**
If you don't have a domain yet:
1. **Use a temporary URL**: `https://example.com` (for initial signup)
2. **Update later**: Once approved, you can update your URL in Media.net dashboard
3. **Contact support**: If needed, contact Media.net support to update your URL

### 1.3 Quick GitHub Pages Setup (Recommended)

#### **Step 1: Create GitHub Repository**
1. Go to [github.com](https://github.com)
2. Click **"New repository"**
3. Name: `durrah-clinic-web`
4. Make it **Public**
5. Click **"Create repository"**

#### **Step 2: Upload Your App**
1. **Clone the repository**:
   ```bash
   git clone https://github.com/yourusername/durrah-clinic-web.git
   cd durrah-clinic-web
   ```

2. **Copy your app files** to the repository folder
3. **Commit and push**:
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

#### **Step 3: Enable GitHub Pages**
1. Go to your repository on GitHub
2. Click **"Settings"** tab
3. Scroll down to **"Pages"** section
4. **Source**: Select **"Deploy from a branch"**
5. **Branch**: Select **"main"**
6. Click **"Save"**
7. Wait 5-10 minutes for deployment
8. Your URL will be: `https://yourusername.github.io/durrah-clinic-web`

#### **Step 4: Use for Media.net**
- **Website URL**: `https://yourusername.github.io/durrah-clinic-web`
- **Content Category**: Healthcare/Medical
- **Traffic Source**: Desktop Application

### 1.4 Alternative: Netlify Setup

#### **Step 1: Deploy to Netlify**
1. Go to [netlify.com](https://netlify.com)
2. Click **"Sign up"** (use GitHub)
3. Click **"New site from Git"**
4. Choose **GitHub**
5. Select your repository
6. Click **"Deploy site"**
7. Your URL will be: `https://your-app-name.netlify.app`

#### **Step 2: Use for Media.net**
- **Website URL**: `https://your-app-name.netlify.app`
- **Content Category**: Healthcare/Medical
- **Traffic Source**: Desktop Application

### 1.5 Wait for Approval
- **Approval time**: Usually 1-3 days
- **Check email**: You'll receive approval notification
- **Login**: Once approved, login to your Media.net dashboard

---

## **Step 2: Create Ad Units**

### 2.1 Access Ad Units Section
1. **Login** to your Media.net dashboard
2. **Click "Ad Units"** in the left sidebar
3. **Click "Create New Ad Unit"**

### 2.2 Create Header Banner Ad
1. **Ad Unit Name**: "Durrah Header Banner"
2. **Ad Format**: Select **"Banner"**
3. **Size**: Choose **"728x90"**
4. **Click "Create"**
5. **Copy the Ad Unit ID** (looks like `div-gpt-ad-1234567890`)

### 2.3 Create Sidebar Rectangle Ad
1. **Ad Unit Name**: "Durrah Sidebar Rectangle"
2. **Ad Format**: Select **"Display"**
3. **Size**: Choose **"300x250"**
4. **Click "Create"**
5. **Copy the Ad Unit ID**

### 2.4 Create Footer Banner Ad
1. **Ad Unit Name**: "Durrah Footer Banner"
2. **Ad Format**: Select **"Banner"**
3. **Size**: Choose **"728x90"**
4. **Click "Create"**
5. **Copy the Ad Unit ID**

---

## **Step 3: Update Your Configuration**

### 3.1 Update media-net-config.js
Replace the placeholder ad unit IDs with your actual Media.net ad unit IDs:

```javascript
// In media-net-config.js
const MediaNetConfig = {
  // Your Media.net Publisher ID (you'll get this after approval)
  publisherId: 'your-actual-publisher-id', // Replace with your actual publisher ID
  
  // Ad Unit IDs - Replace these with your actual Media.net ad unit IDs
  adUnits: {
    // Header Banner Ad (728x90)
    header: {
      id: 'div-gpt-ad-YOUR-ACTUAL-HEADER-ID', // Replace with your actual header ad unit ID
      size: '728x90',
      description: 'Header banner ad'
    },
    
    // Sidebar Rectangle Ad (300x250)
    sidebar: {
      id: 'div-gpt-ad-YOUR-ACTUAL-SIDEBAR-ID', // Replace with your actual sidebar ad unit ID
      size: '300x250',
      description: 'Sidebar rectangle ad'
    },
    
    // Footer Banner Ad (728x90)
    footer: {
      id: 'div-gpt-ad-YOUR-ACTUAL-FOOTER-ID', // Replace with your actual footer ad unit ID
      size: '728x90',
      description: 'Footer banner ad'
    }
  }
};
```

### 3.2 Update ads-system.js
Replace the placeholder ad unit IDs in the constructor:

```javascript
// In ads-system.js - Update the constructor
constructor() {
  this.isEnabled = false;
  this.adDisplayCount = 0;
  this.lastAdDisplay = null;
  this.adInterval = 30 * 60 * 1000; // 30 minutes
  this.adProvider = 'media.net'; // or 'placeholder', 'amazon', 'direct'
  this.mediaNetAdUnits = {
    header: 'div-gpt-ad-YOUR-ACTUAL-HEADER-ID', // Replace with your actual Media.net ad unit ID
    sidebar: 'div-gpt-ad-YOUR-ACTUAL-SIDEBAR-ID', // Replace with your actual Media.net ad unit ID
    footer: 'div-gpt-ad-YOUR-ACTUAL-FOOTER-ID'   // Replace with your actual Media.net ad unit ID
  };
  this.init();
}
```

---

## **Step 4: Test Your Integration**

### 4.1 Test Media.net Ads
1. **Open your app** in development mode
2. **Enable ads**: Use the "Test Ads" button in Quick Actions
3. **Check console**: Look for Media.net loading messages
4. **Verify ads**: Media.net ads should appear instead of placeholders

### 4.2 Debug Common Issues
If ads don't appear:

1. **Check ad unit IDs**: Ensure you've replaced all placeholder IDs
2. **Check console errors**: Look for Media.net loading errors
3. **Verify approval**: Ensure your Media.net account is approved
4. **Check network**: Ensure your app can access external scripts

### 4.3 Test Different Ad Types
```javascript
// Test different ad types manually
window.adsSystem.showBannerAd(document.getElementById('test-container'));
window.adsSystem.showSponsoredContent(document.getElementById('test-container'));
window.adsSystem.showUpgradePrompt(document.getElementById('test-container'));
```

---

## **Step 5: Monitor Performance**

### 5.1 Media.net Dashboard
1. **Login** to Media.net dashboard
2. **Check "Reports"** section
3. **Monitor metrics**:
   - **Impressions**: Number of ad views
   - **Clicks**: Number of ad clicks
   - **CTR**: Click-through rate
   - **Revenue**: Earnings from ads

### 5.2 App Analytics
1. **Check console logs**: Look for ad display messages
2. **Monitor user feedback**: Check if users report issues
3. **Track performance**: Monitor app performance with ads

---

## **Step 6: Optimize Performance**

### 6.1 Ad Placement Optimization
1. **Test different locations**: Header, sidebar, footer
2. **Monitor user engagement**: Which ad placements work best
3. **A/B test**: Test different ad sizes and formats

### 6.2 Revenue Optimization
1. **Monitor CTR**: Aim for 1-2% click-through rate
2. **Test ad formats**: Banner vs rectangle vs responsive
3. **Optimize timing**: Test different ad intervals

---

## **Step 7: Troubleshooting**

### 7.1 Common Issues

#### **URL Not Accepted**
- **Solution**: Use a real domain or free hosting service
- **Alternative**: Use placeholder URL and update later
- **Contact support**: If needed, contact Media.net support

#### **Ads Not Loading**
```javascript
// Check if Media.net script is loaded
console.log('Media.net loaded:', !!window._mNHandle);

// Check if ad units are configured
console.log('Ad units:', window.adsSystem.mediaNetAdUnits);
```

#### **Ad Unit IDs Not Working**
1. **Verify IDs**: Double-check ad unit IDs in Media.net dashboard
2. **Check format**: Ensure IDs start with `div-gpt-ad-`
3. **Test manually**: Try loading ads manually

#### **Performance Issues**
1. **Reduce ad frequency**: Increase `adInterval` in ads-system.js
2. **Optimize loading**: Ensure Media.net script loads asynchronously
3. **Monitor memory**: Check for memory leaks with ads

### 7.2 Support Resources
- **Media.net Help**: [https://help.media.net/](https://help.media.net/)
- **Media.net Community**: [https://community.media.net/](https://community.media.net/)
- **Technical Support**: Contact Media.net support for technical issues

---

## **Step 8: Next Steps**

### 8.1 After Media.net Integration
1. **Monitor for 1 week**: Track performance and revenue
2. **Optimize based on data**: Adjust ad placement and frequency
3. **Consider additional ad networks**: Amazon Associates, direct partnerships
4. **Implement premium features**: Offer ad-free premium tier

### 8.2 Revenue Optimization
1. **A/B test ad placements**: Test different locations
2. **Optimize ad timing**: Test different intervals
3. **Monitor user feedback**: Ensure ads don't hurt user experience
4. **Consider hybrid approach**: Combine multiple revenue streams

---

## **🎯 Quick Checklist**

- [ ] Created GitHub repository or used alternative hosting
- [ ] Deployed app to web (GitHub Pages/Netlify/Vercel)
- [ ] Signed up for Media.net with valid URL
- [ ] Received approval (1-3 days)
- [ ] Created ad units (header, sidebar, footer)
- [ ] Copied ad unit IDs
- [ ] Updated media-net-config.js
- [ ] Updated ads-system.js
- [ ] Tested integration
- [ ] Monitored performance
- [ ] Optimized based on data

---

## **📞 Support**

If you encounter any issues:
1. **Check console errors** in browser developer tools
2. **Verify ad unit IDs** are correct
3. **Ensure Media.net account** is approved
4. **Contact Media.net support** for technical issues

**Remember**: Media.net approval can take 1-3 days, so be patient during the initial setup phase! 