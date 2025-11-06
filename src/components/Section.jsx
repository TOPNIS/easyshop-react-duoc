import { Container } from 'react-bootstrap';

function Section({ id, title, subtitle, children, className = '', bg = '' }) {
  return (
    <section id={id} className={`py-5 ${bg} ${className}`}>
      <Container>
        {title && <h2 className="text-center mb-4 display-5">{title}</h2>}
        {subtitle && <p className="text-center text-muted mb-5">{subtitle}</p>}
        {children}
      </Container>
    </section>
  );
}

export default Section;