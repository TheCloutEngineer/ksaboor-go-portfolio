module.exports = {
    content: ["./internal/web/templates/**/*.html", "./input.css"],
    darkMode: "class",
    theme: {extend: {}},
    plugins: [
        require("@tailwindcss/typography"),
        require("@tailwindcss/forms"),
        require("@tailwindcss/container-queries"),
    ],
}
