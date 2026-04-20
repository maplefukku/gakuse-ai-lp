export const injectGlobalStyles = () => {
  if (typeof document === 'undefined') return;

  const style = document.createElement('style');
  style.textContent = `
    @keyframes float {
      0% { transform: translateY(0px); }
      50% { transform: translateY(-20px); }
      100% { transform: translateY(0px); }
    }

    .hover-effect {
      position: relative;
      overflow: hidden;
    }

    .hover-effect::after {
      content: '';
      position: absolute;
      width: 100px;
      height: 100px;
      background: radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 70%);
      border-radius: 50%;
      transform: translate(-50%, -50%);
      pointer-events: none;
      left: var(--x);
      top: var(--y);
      opacity: 0;
      transition: opacity 0.3s;
    }

    .hover-effect:hover::after {
      opacity: 1;
    }
  `;
  document.head.appendChild(style);
};
