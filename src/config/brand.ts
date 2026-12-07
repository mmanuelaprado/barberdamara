/**
 * Configurações centrais da Mara Barber.
 * Edite apenas as constantes abaixo para atualizar logo oficial e perfil do Instagram.
 */

export const BRAND_CONFIG = {
  name: 'MARA BARBER',
  since: 'BARBEARIA DESDE 1990',
  address: 'Rua Minas Gerais, 495 – Pituba, Salvador – BA.',
  whatsappNumber: '5571991735811',
  whatsappDisplay: '(71) 99173-5811',
  whatsappUrl:
    'https://wa.me/5571991735811?text=Ol%C3%A1%21%20Conheci%20a%20Mara%20Barber%20pelo%20site%20e%20gostaria%20de%20agendar%20um%20hor%C3%A1rio.',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Rua+Minas+Gerais,+495+-+Pituba,+Salvador+-+BA',

  /**
   * LOGO OFICIAL DA MARA BARBER:
   * Arquivo oficial salvo diretamente em public/images/logo-mara-barber.png
   * e servido em /images/logo-mara-barber.png sem cortes ou alterações.
   */
  officialLogoUrl: '/images/logo-mara-barber.png',

  /**
   * FOTOGRAFIA OFICIAL DA PROFISSIONAL:
   * Arquivo original salvo diretamente em public/images/mara-barber-profissional.png.
   */
  professionalPhotoUrl: '/images/mara-barber-profissional.png',

  /**
   * INSTAGRAM OFICIAL DA MARA BARBER:
   * Cole aqui a URL completa do perfil oficial assim que estiver definida.
   * Exemplo: 'https://www.instagram.com/marabarber/'
   * Enquanto estiver vazio (''), o botão exibe um aviso elegante sem inventar um usuário.
   */
  instagramProfileUrl: '',

  /**
   * PUBLICAÇÕES RECENTES DO INSTAGRAM (OPCIONAL):
   * Quando quiser exibir publicações reais, adicione os links das postagens aqui.
   * Exemplo: ['https://www.instagram.com/p/CODIGO_DO_POST/']
   */
  instagramPostUrls: [] as string[],
};

export const DEVELOPER_CONFIG = {
  name: 'Manuela Prado',
  whatsappNumber: '5571996463245',
  whatsappDisplay: '(71) 99646-3245',
  whatsappUrl:
    'https://wa.me/5571996463245?text=Ol%C3%A1%2C%20Manuela%21%20Gostaria%20de%20conhecer%20seu%20trabalho.',
};
