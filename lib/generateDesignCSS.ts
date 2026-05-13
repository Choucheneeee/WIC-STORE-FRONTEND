interface DesignTokens {
  colors: Record<string, string>;
  fonts: Record<string, string>;
  borderRadius: string;
  button: { bg: string; text: string; hoverBg: string };
  link: { color: string; hoverColor: string };
  heading: { color: string };
  // add more as needed
}

export function generateDesignCSS(design: DesignTokens): string {
  // Resolve placeholders like "{primary}" inside values
  const resolve = (value: string, colors: Record<string, string>) => {
    return value.replace(/\{(\w+)\}/g, (_, key) => colors[key] || '');
  };

  const primary = design.colors.primary;
  const secondary = design.colors.secondary;
  const headingColor = design.heading.color.replace(/\{(\w+)\}/, (_, k) => design.colors[k]);
  const buttonBg = resolve(design.button.bg, design.colors);
  const buttonHoverBg = resolve(design.button.hoverBg, design.colors);
  const linkColor = resolve(design.link.color, design.colors);
  const linkHover = resolve(design.link.hoverColor, design.colors);

  return `
    :root {
      --primary: ${primary};
      --secondary: ${secondary};
      --bg: ${design.colors.background};
      --text: ${design.colors.text};
      --heading-color: ${headingColor};
      --font-heading: ${design.fonts.heading};
      --font-body: ${design.fonts.body};
      --radius: ${design.borderRadius};
    }

    body {
      font-family: var(--font-body);
      color: var(--text);
      background: var(--bg);
    }

    h1, h2, h3, h4, h5, h6,
    .title, .block-text .title {
      font-family: var(--font-heading);
      color: var(--heading-color);
    }

    .subtitle, .block-text .subtitle {
      color: var(--primary);
    }

    /* Buttons (your existing classes) */
    .tf-button.style1,
    .tf-button.style2,
    .tf-button.style3 {
      background-color: ${buttonBg};
      border-color: ${buttonBg};
      color: ${design.button.text};
    }
    .tf-button.style1:hover,
    .tf-button.style2:hover,
    .tf-button.style3:hover {
      background-color: ${buttonHoverBg};
      border-color: ${buttonHoverBg};
    }

    /* Links */
    a, .list-info a, .footer a {
      color: ${linkColor};
    }
    a:hover, .footer a:hover {
      color: ${linkHover};
    }

    /* Active tabs */
    .flat-tabs .menu-tab li.active h5,
    .flat-tabs .menu-tab li.active {
      color: var(--primary) !important;
      border-bottom-color: var(--primary) !important;
    }

    /* Swiper pagination */
    .swiper-pagination-bullet-active {
      background: var(--primary) !important;
    }

    /* Add more class overrides as needed */
  `;
}