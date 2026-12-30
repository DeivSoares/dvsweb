import { fireEvent, render, screen } from '@testing-library/react';
import Main from './components/main';
import Carousel from './components/carousel';
import ContactForm from './components/contactform/contactform';

test('navigates through projects with the carousel controls', () => {
  render(<Carousel />);

  expect(screen.getByRole('group', { name: '1 de 6: Psicoterapia Ativa' })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Próximo projeto' }));

  expect(screen.getByRole('group', { name: /2 de 6: Elemental Wiki/ })).toBeInTheDocument();
});

test('presents the company story and its digital solutions', () => {
  const originalIntersectionObserver = global.IntersectionObserver;
  const originalMatchMedia = window.matchMedia;
  global.IntersectionObserver = undefined;
  window.matchMedia = jest.fn().mockReturnValue({ matches: true });

  try {
    render(<Main />);

    expect(screen.getByRole('heading', { name: /Mais do que criar páginas/ })).toBeInTheDocument();
    expect(screen.getByRole('img', {
      name: 'A partir da sua ideia, a DvS desenvolve sites, sistemas e automações sob medida.',
    })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Sob medida' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Ideias com propósito' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Cuidado em cada entrega' })).toBeInTheDocument();
  } finally {
    global.IntersectionObserver = originalIntersectionObserver;
    window.matchMedia = originalMatchMedia;
  }
});

test('reveals homepage content when mounted without IntersectionObserver', () => {
  const originalIntersectionObserver = global.IntersectionObserver;
  const originalMatchMedia = window.matchMedia;
  global.IntersectionObserver = undefined;
  window.matchMedia = jest.fn().mockReturnValue({ matches: true });

  render(<Main />);

  expect(screen.getByRole('heading', { name: 'Ideias grandes. Soluções digitais à altura.' })).toBeInTheDocument();
  expect(screen.queryByRole('navigation', { name: 'Navegação principal' })).not.toBeInTheDocument();
  const quoteLink = screen.getByRole('link', { name: 'Solicitar um orçamento pelo WhatsApp' });
  expect(quoteLink).toHaveAttribute('href', expect.stringContaining('https://wa.me/5522992326527?text='));
  expect(decodeURIComponent(quoteLink.getAttribute('href'))).toContain('solicitar um orçamento');
  expect(screen.getByRole('link', { name: /Explorar projetos/ })).toHaveAttribute('href', '#projetos');
  expect(screen.getByRole('heading', { name: 'Minhas Stacks' }).closest('.reveal'))
    .toHaveClass('visible');
  expect(screen.getByRole('heading', { name: 'Desenvolvimento Web' }).closest('.service-card'))
    .toHaveClass('visible');
  expect(screen.getByRole('heading', { name: 'Bots Personalizados para Discord' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Manutenção de Sites' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Manutenção de Sistemas' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Desenvolvimento de Sistemas de Gestão' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Consultoria Web' })).toBeInTheDocument();
  expect(screen.getAllByText('BENEFÍCIO')).toHaveLength(6);
  expect(screen.getByRole('heading', { name: 'Conheça o Ascend' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Quero conhecer o Ascend/ }))
    .toHaveAttribute('href', expect.stringContaining('https://wa.me/5522992326527?text='));
  expect(screen.getByText('Política de Privacidade', { selector: 'summary' })).toBeInTheDocument();
  expect(screen.getByText('Direitos Autorais', { selector: 'summary' })).toBeInTheDocument();
  expect(screen.getByText('Termos de Consentimento', { selector: 'summary' })).toBeInTheDocument();
  expect(screen.getByRole('checkbox', { name: /Li e concordo/ })).toBeRequired();

  const serviceHeadings = screen.getAllByRole('heading', { level: 4 }).map((heading) => heading.textContent);
  expect(serviceHeadings.indexOf('Manutenção de Sistemas')).toBe(
    serviceHeadings.indexOf('Manutenção de Sites') + 1,
  );

  const serviceLinks = screen.getAllByRole('link', { name: /Tenho interesse em .* pelo WhatsApp/ });
  expect(serviceLinks).toHaveLength(6);
  serviceLinks.forEach((link) => {
    const serviceName = link.getAttribute('aria-label')
      .replace('Tenho interesse em ', '')
      .replace(' pelo WhatsApp', '');
    const href = link.getAttribute('href');

    expect(href).toContain('https://wa.me/5522992326527?text=');
    expect(decodeURIComponent(href)).toContain(serviceName);
    expect(link).toHaveAttribute('target', '_blank');
  });

  global.IntersectionObserver = originalIntersectionObserver;
  window.matchMedia = originalMatchMedia;
});

test('requires consent before submitting the contact form', () => {
  render(<ContactForm />);

  fireEvent.submit(screen.getByRole('button', { name: 'Enviar mensagem' }).closest('form'));

  expect(screen.getByText('É necessário consentir para enviar o formulário')).toBeInTheDocument();
  expect(screen.getByText(/Revise os campos obrigatórios antes de enviar/)).toBeInTheDocument();
});
