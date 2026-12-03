"use strict";

const getElement = selector => document.querySelector(selector);

document.addEventListener("DOMContentLoaded", () => {
    let timerId = null;

    getElement("#countdown").addEventListener("click", () => {
        clearInterval(timerId);
        timerId = null;
        const eventName = getElement("#event").value.trim();
        const eventDateString = getElement("#date").value.trim();
        const messageLbl = getElement("#message");  

        // make sure user entered event and date 
        if (eventName == "" || eventDateString == "") {
            messageLbl.textContent = "Please enter both a name and a date.";
            return;
        }

        // convert event date string to Date object and check for validity
        const eventDate = new Date(eventDateString);
        if (eventDate.toString() == "Invalid Date") {
            messageLbl.textContent = "Please enter a valid date.";
            return;
        }

        const displayDate = eventDate.toDateString();
        const updateCountdown = () => {
            const today = new Date();
            const difference = eventDate.getTime() - today.getTime();
            const seconds = Math.ceil(difference / 1000);

            if (seconds > 0) {
                const days = Math.floor(seconds / 86400);
                const hours = Math.floor((seconds % 86400) / 3600);
                const minutes = Math.floor((seconds % 3600) / 60);
                const remainingSeconds = seconds % 60;

                messageLbl.textContent =
                    `${days} days, ${hours} hours, ${minutes} minutes, ` +
                    `${remainingSeconds} seconds until ${eventName} ` +
                    `(${displayDate})`;
            } else {
                clearInterval(timerId);
                timerId = null;

                if (eventDate.toDateString() === today.toDateString()) {
                    messageLbl.textContent =
                        `Hooray! Today is ${eventName}! (${displayDate})`;
                } else {
                    const daysAgo = Math.max(1,
                        Math.abs(Math.ceil(difference / 86400000)));
                    messageLbl.textContent =
                        `${eventName} happened ${daysAgo} day(s) ago. ` +
                        `(${displayDate})`;
                }
            }
        };

        updateCountdown();
        if (eventDate.getTime() > Date.now()) {
            timerId = setInterval(updateCountdown, 1000);
        }
    });

    // set focus on first text box
    getElement("#event").focus();
});
