# Firebase Service Account Setup Guide

This guide explains how to create, manage, and secure Firebase service accounts for backend operations.

## Table of Contents

1. [What is a Service Account?](#what-is-a-service-account)
2. [Creating a Service Account](#creating-a-service-account)
3. [Service Account Key Structure](#service-account-key-structure)
4. [Configuration Setup](#configuration-setup)
5. [Security Best Practices](#security-best-practices)
6. [Rotating Service Account Keys](#rotating-service-account-keys)

---

## What is a Service Account?

A Firebase service account is a special type of Google account that represents a non-human user (like an application) that needs to authenticate and interact with Firebase services.

### Why Service Accounts?

- **Backend Operations**: Enables server-side Firebase operations (Admin SDK)
- **Elevated Privileges**: Has full access to Firebase resources
- **Custom Claims**: Can set user roles and permissions
- **Administrative Tasks**: Can perform tasks that regular users cannot

---

## Creating a Service Account

### Step 1: Access Firebase Console

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Click the **gear icon** for Project Settings

### Step 2: Navigate to Service Accounts

1. In Project Settings, click on the **Service Accounts** tab
2. You'll see the Firebase Admin SDK configuration section

### Step 3: Generate New Private Key

1. Click the **"Generate New Private Key"** button
2. A confirmation dialog will appear
3. Read the warning about keeping the key secure
4. Click **"Generate Key"**

### Step 4: Save the Key File

1. A JSON file will be downloaded to your computer
2. Rename the file to `service-account-key.json`
3. Move it to the `/config/` directory
4. **IMPORTANT**: Never commit this file to version control!

---

## Service Account Key Structure

### Field Descriptions

| Field | Description | Example |
|-------|-------------|---------|
| `type` | Account type | `"service_account"` |
| `project_id` | Your Firebase project ID | `"doctor-booking-app"` |
| `private_key_id` | Unique identifier for the private key | `"abc123..."` |
| `private_key` | RSA private key (PEM format) | `"-----BEGIN PRIVATE KEY-----..."` |
| `client_email` | Service account email | `"...@...iam.gserviceaccount.com"` |
| `client_id` | OAuth client ID | `"123456789..."` |

---

## Configuration Setup

### 1. Local Development Setup

#### Place the Key File

```bash
# Create config directory (if not exists)
mkdir -p config

# Move your downloaded key file
mv ~/Downloads/service-account-key.json config/
```

#### Update .env File

```env
# Path to service account key file
FIREBASE_SERVICE_ACCOUNT_KEY_PATH=./config/service-account-key.json
```

#### Add to .gitignore

```gitignore
config/service-account-key.json
**/service-account-key.json
firebase-credentials.json
```

#### Set File Permissions

```bash
# Set read-only for owner only
chmod 400 config/service-account-key.json
```

### 2. Using Environment Variables (Alternative)

```env
# Convert JSON to single-line string
FIREBASE_SERVICE_ACCOUNT_CREDENTIALS='{"type":"service_account","project_id":"..."}'
```

---

## Security Best Practices

1. **Never Commit Service Account Keys** - Add to `.gitignore`
2. **Use Environment-Specific Keys** - Different keys for dev/staging/prod
3. **Implement Least Privilege IAM Roles** - Only assign necessary permissions
4. **Rotate Keys Regularly** - Every 90 days for production
5. **Monitor Key Usage** - Enable audit logging
6. **Secure File Permissions** - `chmod 400` on key files
7. **Use Secret Management in Production** - AWS Secrets Manager, Google Secret Manager, etc.

### Recommended IAM Roles

| Role | When to Use |
|------|-------------|
| `Firebase Admin SDK Administrator Service Agent` | Recommended for backend |
| `Cloud Firestore Service Agent` | For Firestore access |
| `Cloud Messaging Service Agent` | For FCM access |

---

## Rotating Service Account Keys

### Rotation Process

#### 1. Generate New Key

1. Go to Firebase Console → Project Settings → Service Accounts
2. Click **"Generate New Private Key"**
3. Download and save new key

#### 2. Test New Key

```javascript
// test-new-key.js
const admin = require('firebase-admin');
const serviceAccount = require('./config/service-account-key-new.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

console.log('✅ New key works!');
```

#### 3. Deploy New Key

- Replace old key file with new one
- Update secret in secret manager
- Update environment variables

#### 4. Delete Old Key

After confirming the new key works (wait 24-48 hours):

1. Go to Google Cloud Console → IAM & Admin → Service Accounts
2. Select your service account
3. Go to **Keys** tab
4. Click the trash icon next to the old key
5. Confirm deletion

---

## Cloud Deployment

### Vercel Deployment

Add environment variables in Vercel Dashboard:

1. Go to Project Settings → Environment Variables
2. Add `FIREBASE_SERVICE_ACCOUNT_CREDENTIALS`
3. Paste the JSON as a single-line string

### Heroku Deployment

```bash
heroku config:set FIREBASE_SERVICE_ACCOUNT_CREDENTIALS="$(cat service-account-key.json | jq -c .)" --app your-app-name
```

### AWS Elastic Beanstalk

Use AWS Systems Manager Parameter Store:

```bash
aws ssm put-parameter \
  --name "/doctor-booking/firebase-credentials" \
  --value file://service-account-key.json \
  --type "SecureString" \
  --overwrite
```

### Google Cloud Run

Use Google Secret Manager:

```bash
gcloud secrets create firebase-service-account \
  --data-file=service-account-key.json
```

### Docker Deployment

```yaml
# docker-compose.yml
services:
  backend:
    secrets:
      - firebase_credentials
    environment:
      - FIREBASE_SERVICE_ACCOUNT_KEY_PATH=/run/secrets/firebase_credentials

secrets:
  firebase_credentials:
    file: ./config/service-account-key.json
```

---

## Troubleshooting

### Common Issues

**Issue**: "Error: Could not handle the request"

**Cause**: Incorrect service account credentials

**Solution**: Verify the key format and file path

**Issue**: "Permission denied"

**Cause**: Service account lacks necessary IAM roles

**Solution**: Add appropriate roles in Google Cloud Console

**Issue**: "Invalid certificate"

**Cause**: Private key format issue

**Solution**: Ensure private key includes proper line breaks

---

## Resources

- [Firebase Admin SDK Documentation](https://firebase.google.com/docs/admin/setup)
- [Google Cloud Service Accounts](https://cloud.google.com/iam/docs/service-accounts)
- [Managing Service Account Keys](https://cloud.google.com/iam/docs/keys-manage)
