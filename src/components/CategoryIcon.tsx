import React from 'react';
import {
  Smartphone,
  Tv,
  Coffee,
  Armchair,
  Shirt,
  Sparkles,
  ShoppingBag,
  Car,
  Hammer,
  Sprout,
  HeartPulse,
  Dumbbell,
  Baby,
  BookOpen,
  Briefcase,
  Home,
  Dog,
  Factory,
  Sun,
  Building2,
  CarFront,
  Wrench,
  ShieldCheck,
  Truck,
  Music,
  Crown,
  Layers,
} from 'lucide-react';

interface CategoryIconProps {
  slug: string;
  className?: string;
}

export const CategoryIcon: React.FC<CategoryIconProps> = ({ slug, className = 'w-5 h-5' }) => {
  switch (slug) {
    case 'electronics':
      return <Smartphone className={className} />;
    case 'home-appliances':
      return <Coffee className={className} />;
    case 'furniture':
      return <Armchair className={className} />;
    case 'fashion-clothing':
      return <Shirt className={className} />;
    case 'beauty-personal-care':
      return <Sparkles className={className} />;
    case 'supermarket-groceries':
      return <ShoppingBag className={className} />;
    case 'automotive-spare-parts':
      return <Car className={className} />;
    case 'hardware-construction':
      return <Hammer className={className} />;
    case 'agriculture-farming':
      return <Sprout className={className} />;
    case 'health-wellness':
      return <HeartPulse className={className} />;
    case 'sports-fitness':
      return <Dumbbell className={className} />;
    case 'baby-kids':
      return <Baby className={className} />;
    case 'books-stationery':
      return <BookOpen className={className} />;
    case 'office-business-supplies':
      return <Briefcase className={className} />;
    case 'home-living':
      return <Home className={className} />;
    case 'pets-animals':
      return <Dog className={className} />;
    case 'industrial-equipment':
      return <Factory className={className} />;
    case 'solar-renewable-energy':
      return <Sun className={className} />;
    case 'real-estate':
      return <Building2 className={className} />;
    case 'car-hire':
      return <CarFront className={className} />;
    case 'professional-services':
      return <Wrench className={className} />;
    case 'security-cctv':
      return <ShieldCheck className={className} />;
    case 'heavy-machinery':
      return <Truck className={className} />;
    case 'entertainment-events':
      return <Music className={className} />;
    case 'jewelry-luxury':
      return <Crown className={className} />;
    default:
      return <Layers className={className} />;
  }
};
