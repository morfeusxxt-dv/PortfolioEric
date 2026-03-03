export interface Film {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  videoUrl?: string;
}

export interface Photo {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}
