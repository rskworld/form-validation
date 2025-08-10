# Form Validation Demo

A modern, responsive form with real-time validation built with HTML, CSS, and JavaScript. This form provides instant feedback and ensures data integrity before submission.

[![GitHub stars](https://img.shields.io/github/stars/rskworld/form-validation?style=social)](https://github.com/rskworld/form-validation/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/rskworld/form-validation?style=social)](https://github.com/rskworld/form-validation/network/members)
[![GitHub issues](https://img.shields.io/github/issues/rskworld/form-validation)](https://github.com/rskworld/form-validation/issues)
[![GitHub license](https://img.shields.io/github/license/rskworld/form-validation)](https://github.com/rskworld/form-validation/blob/main/LICENSE)

## Features

- **Real-time Validation**: Instant feedback on input fields
- **Password Strength Meter**: Visual indicator of password strength
- **Responsive Design**: Works on all devices
- **Accessible**: Built with accessibility in mind
- **Clean UI**: Modern and user-friendly interface
- **No External Dependencies**: Pure vanilla JavaScript (except FontAwesome for icons)

## Live Demo

[View Live Demo](https://rskworld.in/project/forms/form-validation/)

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/rskworld/form-validation.git
   ```

2. **Navigate to the project directory**
   ```bash
   cd form-validation
   ```

3. **Open `index.html` in your browser**
   - Double-click the file or use a local server
   - For VS Code users: Use the Live Server extension

## Validation Rules

- **Full Name**: Required, minimum 2 characters
- **Email**: Valid email format
- **Phone**: Valid phone number format
- **Password**: 
  - Minimum 8 characters
  - At least one uppercase letter
  - At least one lowercase letter
  - At least one number
  - At least one special character
- **Confirm Password**: Must match the password field

## Project Structure

```
form-validation/
├── index.html         # Main HTML file
├── styles.css         # Styling for the form
├── validation.js      # Form validation logic
└── README.md          # Project documentation
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Customization

### Change Form Fields
Edit the `index.html` file to modify form fields and validation rules.

### Styling
Modify `styles.css` to change colors, fonts, and layout:
```css
:root {
  --primary-color: #0d6efd;
  --secondary-color: #6c757d;
  --success-color: #198754;
}
```

### Form Submission
By default, the form shows a success message. To connect to a backend:
1. Update the form's `action` attribute in `index.html`
2. Process the form data in your backend script

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Contact

For any queries or support, please contact:

- **Name**: Molla Samser
- **Email**: [help@rskworld.in](mailto:help@rskworld.in)
- **Website**: [rskworld.in](https://rskworld.in)
- **Phone**: [+91 9330539277](tel:+919330539277)

## Support

If you find this project helpful, please consider giving it a ⭐️ on [GitHub](https://github.com/rskworld/form-validation).

---

<div align="center">
  <p>Developed with ❤️ by <a href="https://rskworld.in">Molla Samser</a></p>
  <p>Need a custom website or web application? <a href="mailto:help@rskworld.in">Get in touch</a>!</p>
</div>
