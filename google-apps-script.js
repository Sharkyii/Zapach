/**
 * Google Apps Script for Zapach International
 * 
 * SETUP INSTRUCTIONS:
 * 1. Open your Google Sheet
 * 2. Go to Extensions > Apps Script
 * 3. Delete any existing code and paste this entire script
 * 4. Save the project (name it "Zapach Inquiry Handler")
 * 5. Click Deploy > New deployment
 * 6. Select type: Web app
 * 7. Execute as: Me
 * 8. Who has access: Anyone
 * 9. Click Deploy and copy the Web app URL
 * 10. Paste the URL in your .env file as GOOGLE_APPS_SCRIPT_URL
 * 
 * SHEET REQUIREMENT:
 * Create a sheet named "Inquiries" with these headers in Row 1:
 * Category | Product Name | Quantity | Scale | Email | Phone | Additional Details | Submitted At | Status
 */

// Handle POST requests
function doPost(e) {
    try {
        const data = JSON.parse(e.postData.contents);

        if (data.action === 'addInquiry') {
            return addInquiry(data.data);
        }

        return ContentService.createTextOutput(JSON.stringify({
            success: false,
            error: 'Unknown action'
        })).setMimeType(ContentService.MimeType.JSON);

    } catch (error) {
        return ContentService.createTextOutput(JSON.stringify({
            success: false,
            error: error.toString()
        })).setMimeType(ContentService.MimeType.JSON);
    }
}

// Handle GET requests (for testing)
function doGet(e) {
    return ContentService.createTextOutput(JSON.stringify({
        status: 'ok',
        message: 'Zapach Inquiry Handler is running'
    })).setMimeType(ContentService.MimeType.JSON);
}

// Add inquiry to the Inquiries sheet
function addInquiry(inquiry) {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName('Inquiries');

    // Create Inquiries sheet if it doesn't exist
    if (!sheet) {
        sheet = ss.insertSheet('Inquiries');
        // Add headers
        sheet.getRange('A1:I1').setValues([[
            'Category',
            'Product Name',
            'Quantity',
            'Scale',
            'Email',
            'Phone',
            'Additional Details',
            'Submitted At',
            'Status'
        ]]);
        // Format headers
        sheet.getRange('A1:I1').setFontWeight('bold').setBackground('#059669').setFontColor('white');
        sheet.setFrozenRows(1);
    }

    // Format the date for local timezone
    const submittedDate = new Date(inquiry.submittedAt);
    const formattedDate = Utilities.formatDate(submittedDate, 'Asia/Kolkata', 'yyyy-MM-dd HH:mm:ss');

    // Append the inquiry
    sheet.appendRow([
        inquiry.category,
        inquiry.productName,
        inquiry.quantity,
        inquiry.scale,
        inquiry.email,
        inquiry.phone,
        inquiry.additionalDetails || '',
        formattedDate,
        'New'
    ]);

    return ContentService.createTextOutput(JSON.stringify({
        success: true,
        message: 'Inquiry added successfully'
    })).setMimeType(ContentService.MimeType.JSON);
}
