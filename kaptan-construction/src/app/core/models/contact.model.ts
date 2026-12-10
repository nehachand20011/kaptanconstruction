export interface ContactInformation {
  phone: string;
  email: string;
  address: string;
  city: string;
  country: string;
  businessHours: string;
  mapEmbedUrl: string;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}
