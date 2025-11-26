// button.js
class Button {
  constructor({ text = 'Click Me', type = 'primary', onClick = null }) {
    this.text = text;
    this.type = type; // 'primary', 'secondary', 'outline'
    this.onClick = onClick;
  }

  render() {
    const button = document.createElement('button');
    button.innerText = this.text;
    button.style.cssText = `
      padding: 10px 20px;
      border-radius: 8px;
      font-size: 0.95rem;
      cursor: pointer;
      transition: all 0.2s;
      border: none;
      margin: 4px;
    `;

    switch (this.type) {
      case 'primary':
        button.style.backgroundColor = '#4f46e5';
        button.style.color = '#fff';
        button.addEventListener('mouseenter', () => button.style.backgroundColor = '#4338ca');
        button.addEventListener('mouseleave', () => button.style.backgroundColor = '#4f46e5');
        break;
      case 'secondary':
        button.style.backgroundColor = '#e5e7eb';
        button.style.color = '#111827';
        button.addEventListener('mouseenter', () => button.style.backgroundColor = '#d1d5db');
        button.addEventListener('mouseleave', () => button.style.backgroundColor = '#e5e7eb');
        break;
      case 'outline':
        button.style.backgroundColor = 'transparent';
        button.style.color = '#4f46e5';
        button.style.border = '2px solid #4f46e5';
        button.addEventListener('mouseenter', () => {
          button.style.backgroundColor = '#4f46e5';
          button.style.color = '#fff';
        });
        button.addEventListener('mouseleave', () => {
          button.style.backgroundColor = 'transparent';
          button.style.color = '#4f46e5';
        });
        break;
      default:
        break;
    }

    if (typeof this.onClick === 'function') {
      button.addEventListener('click', this.onClick);
    }

    return button;
  }
}

// Example usage:
// const myButton = new Button({ text: "Submit", type: "primary", onClick: () => alert("Clicked!") });
// document.body.appendChild(myButton.render());

export { Button };
