export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  badgeImageUrl?: string;
  url: string;
  credentialId?: string;
}

export const certifications: Certification[] = [
  {
    id: 'cert-talento-tech-datos',
    name: 'Análisis de Datos Nivel Avanzado (159 horas)',
    issuer: 'Talento Tech · MinTIC y Universidad Tecnológica de Bolívar',
    date: '2026-02-26',
    badgeImageUrl: '/certificados/talento-tech-analisis-datos.webp',
    url: 'https://wallet.xertify.co/certificates/C9384B2AA006?v=d515f0f7-3d4a-47a7-a47c-5aaa2a2e31cb',
    credentialId: 'C9384B2AA006',
  },
  {
    id: 'cert-hubspot',
    name: 'Software de ventas de HubSpot',
    issuer: 'HubSpot Academy',
    date: '2026-10-08',
    badgeImageUrl: 'https://hubspot-credentials-na1.s3.amazonaws.com/prod/badges/user/452fbce214ed4bfa8583dc8f3d693d57.png',
    url: 'https://app.hubspot.com/academy/achievements/g38lctm5/es/1/andrew-jose-licona-blanco/software-de-ventas-de-hubspot',
    credentialId: 'g38lctm5',
  },
  {
    id: 'cert-hubspot-ventas-inbound',
    name: 'Certificado en ventas inbound',
    issuer: 'HubSpot Academy',
    date: '2026-10-02',
    badgeImageUrl: 'https://hubspot-credentials-na1.s3.amazonaws.com/prod/badges/user/c9b7379b7ed7422b97d42d41a4a662d9.png',
    url: 'https://app.hubspot.com/academy/achievements/8fpw74pg/es/1/andrew-jose-licona-blanco/certificado-en-ventas-inbound',
    credentialId: '8fpw74pg',
  },
  {
    id: 'cert-hubspot-inbound',
    name: 'Certificado en inbound',
    issuer: 'HubSpot Academy',
    date: '2026-09-25',
    badgeImageUrl: 'https://hubspot-credentials-na1.s3.amazonaws.com/prod/badges/user/620d507a88104dd78508611db985cd8b.png',
    url: 'https://app.hubspot.com/academy/achievements/jghvz1dj/es/1/andrew-jose-licona-blanco/certificado-en-inbound',
    credentialId: 'jghvz1dj',
  },
];
