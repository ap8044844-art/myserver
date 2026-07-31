const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.json({
        status: "success",
        screen_type: "login",
        login_screen: {
            title: "लॉगिन करें",
            input_hint: "अपनी Key यहाँ दर्ज करें",
            login_button_text: "लॉगिन करें",
            background_style: "dark"
        },
        main_ui: {
            welcome_message: "स्वागत है!",
            buttons: [
                { id: 1, title: "I'm bored1", action: "feature_1" },
                { id: 2, title: "speed 2", action: "feature_2" },
                { id: 3, title: "GET KEY", action: "open_link", url: "https://dulcet-nougat-490430.netlify.app/" },
                { id: 4, title: "TELEGRAM", action: "open_link", url: "https://t.me/urielxiterofo" },
                { id: 5, title: "YOUTUBE", action: "open_link", url: "https://www.youtube.com/@OmZxas-n6d" }
            ]
        }
    });
});

app.listen(process.env.PORT || 3000, () => {
    console.log("Server is running!");
});
