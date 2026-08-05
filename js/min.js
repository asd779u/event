document.addEventListener("DOMContentLoaded", function () {
  // 1. التمرير السلس إلى قسم المتحدثين (Smooth Scroll)
  const goSpeakersBtn = document.getElementById("go-speakers");
  if (goSpeakersBtn) {
    goSpeakersBtn.addEventListener("click", function (e) {
      e.preventDefault();
      const targetSection = document.getElementById("speakers");
      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: "smooth",
        });
      }
    });
  }

  // 2. فتح القائمة الجانبية (Aside Bar)
  const barOpen = document.querySelector(".bar");
  const aside = document.querySelector(".aside");

  if (barOpen && aside) {
    barOpen.addEventListener("click", function () {
      aside.style.transition = "right 0.7s ease, width 0.7s ease";
      aside.style.right = "0";
      aside.style.width = "100%";
    });
  }

  // 3. إغلاق القائمة الجانبية (Aside Bar)
  const barClose = document.querySelector(".bar2");

  if (barClose && aside) {
    barClose.addEventListener("click", function () {
      aside.style.transition = "right 1s ease, width 1s ease";
      aside.style.right = "-250px";
      aside.style.width = "250px";
    });
  }

  // 4. التبديل بين الأيام وإظهار المحتوى الخاص بكل يوم (Tabs)
  const tabs = document.querySelectorAll(".schedule-tabs .tab-item");
  const contents = document.querySelectorAll(".schedule-content .tab-content");

  tabs.forEach((tab) => {
    tab.addEventListener("click", function () {
      // إزالة الكلاس active من جميع الأزرار
      tabs.forEach((t) => t.classList.remove("active"));

      // إخفاء كافة المحتويات
      contents.forEach((c) => c.classList.remove("active"));

      // إضافة الكلاس active لليوم المحدد
      this.classList.add("active");

      // إظهار المحتوى التابع لليوم المحدد
      const targetId = this.getAttribute("data-tab");
      const targetContent = document.getElementById(targetId);
      if (targetContent) {
        targetContent.classList.add("active");
      }
    });
  });
});
