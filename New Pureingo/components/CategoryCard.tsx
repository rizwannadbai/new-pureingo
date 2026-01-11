import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface CategoryCardProps {
  name: string;
  image: string;
  slug: string;
  productCount: number;
}

export default function CategoryCard({ name, image, slug, productCount }: CategoryCardProps) {
  return (
    <Link
      href={`/products?category=${slug}`}
      className="card overflow-hidden group"
    >
      <div className="relative h-48 overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-xl font-bold text-white mb-1">{name}</h3>
          <p className="text-sm text-gray-200">{productCount} products</p>
        </div>
      </div>
      <div className="p-4 flex items-center justify-center text-primary-600 font-semibold group-hover:text-primary-700">
        Explore <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
