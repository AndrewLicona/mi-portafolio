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
    id: 'cert-hubspot',
    name: 'Software de ventas de HubSpot',
    issuer: 'HubSpot Academy',
    date: '2025-02-10',
    badgeImageUrl: 'https://hubspot-credentials-na1.s3.amazonaws.com/prod/badges/user/452fbce214ed4bfa8583dc8f3d693d57.png',
    url: 'https://app.hubspot.com/academy/achievements/g38lctm5/es/1/andrew-jose-licona-blanco/software-de-ventas-de-hubspot',
    credentialId: 'g38lctm5',
  },
];
