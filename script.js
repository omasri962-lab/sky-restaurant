const reservationForm = document.getElementById("reservationForm");
const message = document.getElementById("message");
const bookingBox = document.getElementById("bookingBox");
const openButton = document.getElementById("openBooking");
const closeButton = document.getElementById("closeBooking");

// رسالة تأكيد الحجز
if (reservationForm) {
    reservationForm.addEventListener("submit", function (event) {
        event.preventDefault();
        message.textContent = "تم استلام طلب الحجز بنجاح في Sky Restaurant!";
        reservationForm.reset();
    });
}

// فتح وإغلاق مربع الحجز (بالصفحة الرئيسية فقط)
if (bookingBox && openButton && closeButton) {
    openButton.addEventListener("click", function (event) {
        event.preventDefault();
        message.textContent = "";
        bookingBox.showModal();
    });

    closeButton.addEventListener("click", function () {
        bookingBox.close();
    });
}
