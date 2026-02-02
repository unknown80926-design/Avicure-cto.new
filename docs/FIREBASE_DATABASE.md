# Firebase Database Setup Guide

This guide explains the database structure and setup for the Doctor Appointment Booking Application.

## Table of Contents

1. [Database Selection](#database-selection)
2. [Database Structure](#database-structure)
3. [Collection Schemas](#collection-schemas)
4. [Real-time Features](#real-time-features)

---

## Database Selection

### Choice: Cloud Firestore

We have selected **Cloud Firestore** over Realtime Database based on:

| Feature | Firestore | Realtime Database |
|---------|-----------|-------------------|
| Data Model | Document-oriented | JSON tree |
| Query Capabilities | Complex queries, compound indexes | Limited queries |
| Scalability | Automatic scaling, global distribution | Limited to single region |
| Offline Support | Built-in | Built-in |

### Why Firestore?

1. **Complex Queries**: Appointment booking requires filtering by date, doctor, specialty, and status
2. **Structured Data**: Patient records, doctor profiles have well-defined schemas
3. **Better Security Rules**: More granular control over document-level access
4. **Subcollections**: Natural fit for nested data (appointments within doctor profiles)

---

## Database Structure

### High-Level Schema

```
doctor-booking-app (project)
├── users/ (collection) - User profiles
├── doctors/ (collection) - Doctor profiles
├── patients/ (collection) - Patient profiles
├── appointments/ (collection) - Appointments
├── specialties/ (collection) - Medical specialties
├── availability/ (collection) - Doctor availability slots
├── reviews/ (collection) - Patient reviews
├── notifications/ (collection) - User notifications
└── medicalRecords/ (collection) - Medical records
```

---

## Collection Schemas

### 1. Users Collection

```javascript
// users/{userId}
{
  "uid": "string",                    // Firebase Auth UID
  "email": "string",
  "displayName": "string",
  "photoURL": "string (optional)",
  "role": "PATIENT|DOCTOR|ADMIN",
  "emailVerified": "boolean",
  "createdAt": "timestamp",
  "updatedAt": "timestamp",
  "lastLoginAt": "timestamp",
  "isActive": "boolean"
}
```

### 2. Doctors Collection

```javascript
// doctors/{doctorId}
{
  "uid": "string",
  "email": "string",
  "displayName": "string",
  "photoURL": "string",
  "phoneNumber": "string",
  
  // Professional Information
  "specialtyId": "string",
  "specialtyName": "string",
  "licenseNumber": "string",
  "yearsOfExperience": "number",
  "education": [...],
  "certifications": [...],
  
  // Practice Information
  "clinicName": "string",
  "clinicAddress": {
    "street": "string",
    "city": "string",
    "state": "string",
    "zipCode": "string",
    "coordinates": { "latitude": "number", "longitude": "number" }
  },
  "consultationFee": "number",
  "consultationDuration": "number",
  
  // Availability
  "workingHours": {
    "monday": { "start": "08:00", "end": "17:00" },
    "tuesday": { "start": "08:00", "end": "17:00" },
    // ... other days
  },
  
  // Statistics
  "totalAppointments": "number",
  "averageRating": "number",
  "reviewCount": "number",
  
  "isAvailable": "boolean",
  "isVerified": "boolean",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

### 3. Patients Collection

```javascript
// patients/{patientId}
{
  "uid": "string",
  "email": "string",
  "displayName": "string",
  "photoURL": "string",
  "phoneNumber": "string",
  
  "dateOfBirth": "timestamp",
  "gender": "MALE|FEMALE|OTHER",
  "bloodType": "string (optional)",
  "allergies": [...],
  "medications": [...],
  
  "emergencyContact": {
    "name": "string",
    "relationship": "string",
    "phoneNumber": "string"
  },
  
  "totalAppointments": "number",
  "lastVisitAt": "timestamp",
  
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

### 4. Appointments Collection

```javascript
// appointments/{appointmentId}
{
  "appointmentId": "string",
  "doctorId": "string",
  "patientId": "string",
  "specialtyId": "string",
  
  // Scheduling
  "scheduledDate": "timestamp",
  "startTime": "string",             // Format: "HH:mm"
  "endTime": "string",
  "duration": "number",              // In minutes
  
  // Status Workflow
  "status": "PENDING|CONFIRMED|IN_PROGRESS|COMPLETED|CANCELLED|NO_SHOW",
  "statusHistory": [...],
  
  // Appointment Details
  "consultationType": "IN_PERSON|VIDEO|PHONE",
  "reasonForVisit": "string",
  "symptoms": "string (optional)",
  "notes": "string (optional)",
  
  // Pricing
  "fee": "number",
  "paymentStatus": "PENDING|PAID|REFUNDED",
  
  "createdAt": "timestamp",
  "updatedAt": "timestamp",
  "completedAt": "timestamp (optional)"
}
```

### 5. Specialties Collection

```javascript
// specialties/{specialtyId}
{
  "specialtyId": "string",
  "name": "string",                  // e.g., "Cardiology", "Dermatology"
  "description": "string",
  "icon": "string",
  "isActive": "boolean",
  "doctorCount": "number",
  "createdAt": "timestamp"
}
```

### 6. Availability Collection

```javascript
// availability/{slotId}
{
  "slotId": "string",
  "doctorId": "string",
  "date": "timestamp",
  "startTime": "string",
  "endTime": "string",
  "isAvailable": "boolean",
  "appointmentId": "string (optional)",
  "bookedBy": "string (optional)",
  "createdAt": "timestamp"
}
```

### 7. Reviews Collection

```javascript
// reviews/{reviewId}
{
  "reviewId": "string",
  "appointmentId": "string",
  "doctorId": "string",
  "patientId": "string",
  "patientName": "string",
  "rating": "number",                // 1-5 stars
  "comment": "string",
  "isVerified": "boolean",
  "isFlagged": "boolean",
  "createdAt": "timestamp"
}
```

### 8. Notifications Collection

```javascript
// notifications/{notificationId}
{
  "notificationId": "string",
  "recipientId": "string",
  "type": "APPOINTMENT_CONFIRMED|APPOINTMENT_CANCELLED|REMINDER|MESSAGE|SYSTEM",
  "title": "string",
  "body": "string",
  "data": { ... },
  
  "read": "boolean",
  "readAt": "timestamp (optional)",
  
  "createdAt": "timestamp"
}
```

### 9. Medical Records Collection

```javascript
// medicalRecords/{recordId}
{
  "recordId": "string",
  "patientId": "string",
  "doctorId": "string",
  "appointmentId": "string (optional)",
  
  "recordType": "CONSULTATION|LAB_RESULT|PRESCRIPTION|IMAGING|VACCINATION",
  "title": "string",
  "description": "string",
  "diagnosis": "string (optional)",
  
  "attachments": [
    {
      "fileName": "string",
      "fileUrl": "string",
      "fileType": "string",
      "uploadedAt": "timestamp"
    }
  ],
  
  "createdAt": "timestamp"
}
```

---

## Real-time Features

### Firestore Real-time Listeners

Use `onSnapshot()` for real-time updates:

```javascript
import { onCollectionChange } from '@/config/firebase';

// Listen to appointment status changes
const unsubscribe = onCollectionChange(
  'appointments',
  [['patientId', '==', userId]],
  (snapshot) => {
    const appointments = snapshotToArray(snapshot);
    updateUI(appointments);
  }
);

// Cleanup when component unmounts
useEffect(() => {
  return () => unsubscribe();
}, []);
```

### Real-time Use Cases

1. **Appointment Status Updates** - Patient receives instant notification when doctor confirms/cancels
2. **Availability Updates** - Patients see live availability as slots get booked
3. **Notifications** - Real-time push notifications for reminders

---

## Performance Tips

1. **Pagination**: Use `startAfter()` for paginated queries
2. **Denormalization**: Store frequently accessed data in multiple documents
3. **Limit Field Fetching**: Only fetch needed fields
4. **Use Array-contains**: For many-to-many relationships
5. **Create Indexes**: For complex queries

### Example Pagination

```javascript
import { getCollection } from '@/config/firebase';

// First page
const firstPage = await getDocs(
  query(collection(db, 'appointments'), orderBy('createdAt', 'desc'), limit(20))
);

// Next page
const lastDoc = firstPage.docs[firstPage.docs.length - 1];
const nextPage = await getDocs(
  query(
    collection(db, 'appointments'),
    orderBy('createdAt', 'desc'),
    startAfter(lastDoc),
    limit(20)
  )
);
```

---

## Resources

- [Firestore Documentation](https://firebase.google.com/docs/firestore)
- [Firestore Security Rules](https://firebase.google.com/docs/firestore/security/rules-structure)
- [Firestore Best Practices](https://firebase.google.com/docs/firestore/best-practices)
