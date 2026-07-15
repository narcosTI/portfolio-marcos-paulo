import { useState, useEffect, FormEvent } from 'react';
import { 
  Truck, 
  Leaf, 
  User, 
  Heart, 
  HelpCircle, 
  ShoppingBag, 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  Lock, 
  UserCircle, 
  Save, 
  CreditCard, 
  QrCode, 
  Barcode, 
  ArrowDown, 
  ArrowLeft, 
  Sprout, 
  Star, 
  CheckCircle2, 
  MapPin, 
  AlertCircle,
  Sparkles,
  Coffee,
  Flower2,
  Shirt,
  Brush,
  CupSoda,
  Search,
  Instagram,
  Facebook,
  Twitter,
  FlameKindling
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  fallbackIcon: any;
  quantity: number;
}

interface EcoStoreProps {
  onBackToPortfolio: () => void;
}

const products = [
  {
    id: 1,
    name: 'Escova de Dentes de Bambu',
    category: 'higiene',
    price: 22.90,
    image: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=400&h=400&fit=crop',
    fallbackIcon: Sparkles,
    description: 'Cabo 100% biodegradável de bambu natural com cerdas de nylon reciclável.',
    badge: 'Biodegradável',
    rating: 4.8,
    reviews: 234
  },
  {
    id: 2,
    name: 'Garrafa Térmica de Aço Inox',
    category: 'cozinha',
    price: 89.90,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop',
    fallbackIcon: Coffee,
    description: 'Aço inoxidável premium, mantém bebidas quentes por 12h e frias por 24h.',
    badge: 'Reutilizável',
    rating: 4.9,
    reviews: 567
  },
  {
    id: 3,
    name: 'Sacola de Algodão Orgânico',
    category: 'moda',
    price: 35.00,
    image: 'https://images.unsplash.com/photo-1610419552284-5a8d0a8a0e0a?w=400&h=400&fit=crop',
    fallbackIcon: ShoppingBag,
    description: 'Algodão 100% orgânico certificado, super resistente e lavável à máquina.',
    badge: 'Orgânico',
    rating: 4.7,
    reviews: 189
  },
  {
    id: 4,
    name: 'Kit Canudos de Inox',
    category: 'cozinha',
    price: 24.90,
    image: 'https://images.unsplash.com/photo-1571844307889-74ee7e1d63d1?w=400&h=400&fit=crop',
    fallbackIcon: CupSoda,
    description: '4 canudos de aço inox com escova de limpeza. Zero plástico, reutilizável para sempre.',
    badge: 'Zero Plástico',
    rating: 4.6,
    reviews: 312
  },
  {
    id: 5,
    name: 'Shampoo Sólido Natural',
    category: 'higiene',
    price: 34.90,
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&h=400&fit=crop',
    fallbackIcon: Sparkles,
    description: 'Sem sulfatos, silicone ou parabenos. Embalagem 100% compostável.',
    badge: 'Natural',
    rating: 4.5,
    reviews: 178
  },
  {
    id: 6,
    name: 'Vela de Cera de Soja Artesanal',
    category: 'casa',
    price: 45.00,
    image: 'https://images.unsplash.com/photo-1601924638867-3a6de6b7a500?w=400&h=400&fit=crop',
    fallbackIcon: FlameKindling,
    description: 'Cera de soja 100% natural, pavio de algodão, aroma essencial importado.',
    badge: 'Artesanal',
    rating: 4.9,
    reviews: 423
  },
  {
    id: 7,
    name: 'Escova de Limpeza de Fibra de Coco',
    category: 'casa',
    price: 18.90,
    image: 'https://images.unsplash.com/photo-1585659722983-3a675dabf23d?w=400&h=400&fit=crop',
    fallbackIcon: Brush,
    description: 'Fibra de coco 100% natural, cabo de madeira de reflorestamento.',
    badge: 'Natural',
    rating: 4.7,
    reviews: 156
  },
  {
    id: 8,
    name: 'Copo Dobrável de Silicone',
    category: 'cozinha',
    price: 29.90,
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=400&fit=crop',
    fallbackIcon: CupSoda,
    description: 'Silicone atóxico de grau alimentício, ideal para viagens e aventuras.',
    badge: 'Portátil',
    rating: 4.4,
    reviews: 89
  },
  {
    id: 9,
    name: 'Camiseta de Algodão Reciclado',
    category: 'moda',
    price: 79.90,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
    fallbackIcon: Shirt,
    description: 'Tecido feito com 60% algodão reciclado e 40% PET reciclado. Conforto sustentável.',
    badge: 'Reciclado',
    rating: 4.6,
    reviews: 267
  }
];

export default function EcoStore({ onBackToPortfolio }: EcoStoreProps) {
  const [filter, setFilter] = useState<string>('all');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState<boolean>(false);
  const [clientModalOpen, setClientModalOpen] = useState<boolean>(false);
  const [paymentModalOpen, setPaymentModalOpen] = useState<boolean>(false);
  const [selectedPayment, setSelectedPayment] = useState<string>('credit');
  
  // Client account form state
  const [clientForm, setClientForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });

  // Dynamic Toast
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  // Load client data & cart from localStorage on mount
  useEffect(() => {
    const savedClient = localStorage.getItem('ecoStoreClient');
    if (savedClient) {
      setClientForm(JSON.parse(savedClient));
    }
  }, []);

  const triggerToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  const handleAddToCart = (id: number) => {
    const product = products.find(p => p.id === id);
    if (!product) return;

    setCart(prev => {
      const existing = prev.find(item => item.id === id);
      if (existing) {
        return prev.map(item => item.id === id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        fallbackIcon: product.fallbackIcon,
        quantity: 1
      }];
    });

    triggerToast(`${product.name} adicionado ao carrinho! 🛒`, 'success');
    setCartOpen(true);
  };

  const handleUpdateQuantity = (id: number, change: number) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === id);
      if (!existing) return prev;
      const nextQty = existing.quantity + change;
      if (nextQty <= 0) {
        triggerToast(`${existing.name} removido do carrinho`, 'error');
        return prev.filter(item => item.id !== id);
      }
      return prev.map(item => item.id === id ? { ...item, quantity: nextQty } : item);
    });
  };

  const handleRemoveFromCart = (id: number) => {
    const existing = cart.find(item => item.id === id);
    if (existing) {
      triggerToast(`${existing.name} removido do carrinho`, 'error');
      setCart(prev => prev.filter(item => item.id !== id));
    }
  };

  // Cart totals
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shippingThreshold = 150;
  const remainingForFreeShipping = shippingThreshold - cartSubtotal;
  const hasFreeShipping = cartSubtotal >= shippingThreshold;

  const handleSaveClient = (e: FormEvent) => {
    e.preventDefault();
    localStorage.setItem('ecoStoreClient', JSON.stringify(clientForm));
    triggerToast('Seus dados ecológicos foram salvos! ✅', 'success');
    setClientModalOpen(false);
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      triggerToast('Seu carrinho está vazio! 🛒', 'error');
      return;
    }
    if (!clientForm.name || !clientForm.address) {
      triggerToast('Complete seus dados de entrega primeiro! 📝', 'error');
      setCartOpen(false);
      setTimeout(() => {
        setClientModalOpen(true);
      }, 300);
      return;
    }
    setCartOpen(false);
    setPaymentModalOpen(true);
  };

  const handleConfirmPayment = () => {
    const orderNumber = Math.floor(Math.random() * 900000) + 100000;
    const paymentNames: Record<string, string> = {
      credit: 'Cartão de Crédito',
      pix: 'PIX',
      boleto: 'Boleto Bancário'
    };

    triggerToast(`✅ Pedido #${orderNumber} confirmado! R$ ${cartSubtotal.toFixed(2)} via ${paymentNames[selectedPayment]}. Obrigado por comprar na EcoStore! 🌍`, 'success');
    setCart([]);
    setPaymentModalOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredProducts = filter === 'all' ? products : products.filter(p => p.category === filter);

  // Helper to render star rating
  const renderStars = (rating: number) => {
    const stars = [];
    const full = Math.floor(rating);
    const half = rating - full >= 0.5;
    for (let i = 0; i < 5; i++) {
      if (i < full) {
        stars.push(<Star key={i} size={14} className="fill-[#e9b13b] text-[#e9b13b]" />);
      } else if (i === full && half) {
        stars.push(<Star key={i} size={14} className="text-[#e9b13b] fill-[#e9b13b] opacity-70" />);
      } else {
        stars.push(<Star key={i} size={14} className="text-gray-300" />);
      }
    }
    return stars;
  };

  return (
    <div className="min-h-screen bg-[#f8faf7] text-[#1a1f1c] font-sans antialiased selection:bg-[#2d5e3b] selection:text-white pb-12">
      
      {/* 1. Header Top Bar */}
      <div className="bg-[#1a3d26] text-white py-2 text-xs font-medium tracking-wide border-b border-[#122e1d]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4 flex-wrap justify-center">
            <span className="flex items-center gap-1.5 opacity-90">
              <Truck size={14} className="text-[#e9b13b]" />
              Frete Grátis acima de R$150
            </span>
            <span className="flex items-center gap-1.5 opacity-90">
              <Leaf size={14} className="text-[#e9b13b]" />
              Produtos 100% Sustentáveis
            </span>
          </div>

          <div className="flex items-center gap-6">
            <button 
              onClick={onBackToPortfolio}
              className="text-white hover:text-[#f4c85b] font-bold flex items-center gap-1 bg-white/10 px-2.5 py-0.5 rounded-full text-[10px] transition-colors"
            >
              <ArrowLeft size={10} />
              Voltar ao Portfólio
            </button>
            <button 
              onClick={() => setClientModalOpen(true)}
              className="hover:text-[#f4c85b] transition-colors flex items-center gap-1"
            >
              <User size={14} />
              Minha Conta
            </button>
            <a href="#" className="hover:text-[#f4c85b] transition-colors flex items-center gap-1">
              <Heart size={14} />
              Favoritos
            </a>
            <a href="#" className="hover:text-[#f4c85b] transition-colors flex items-center gap-1">
              <HelpCircle size={14} />
              Ajuda
            </a>
          </div>
        </div>
      </div>

      {/* 2. Navbar */}
      <nav className="sticky top-0 z-40 bg-white border-b border-[#e2e8e4] shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 text-2xl font-extrabold text-[#2d5e3b] tracking-tight hover:opacity-90 transition-opacity">
            <Sprout className="text-[#e9b13b] animate-bounce" size={28} />
            <span>EcoStore</span>
          </a>

          <ul className="hidden md:flex items-center gap-8 text-sm font-semibold text-[#4a5d53]">
            <li><a href="#" className="text-[#2d5e3b] border-b-2 border-[#e9b13b] pb-1">Início</a></li>
            <li><a href="#produtosGrid" className="hover:text-[#2d5e3b] transition-colors">Produtos</a></li>
            <li><a href="#" className="hover:text-[#2d5e3b] transition-colors">Categorias</a></li>
            <li><a href="#" className="hover:text-[#2d5e3b] transition-colors">Impacto Verde</a></li>
            <li><a href="#" className="hover:text-[#2d5e3b] transition-colors">Sobre Nós</a></li>
          </ul>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setClientModalOpen(true)}
              className="p-2.5 text-[#4a5d53] hover:text-[#2d5e3b] hover:bg-[#f8faf7] rounded-full transition-all"
              title="Minha Conta"
            >
              <UserCircle size={22} />
            </button>

            <button 
              onClick={() => setCartOpen(true)}
              className="p-2.5 text-[#4a5d53] hover:text-[#2d5e3b] hover:bg-[#f8faf7] rounded-full transition-all relative"
              title="Carrinho"
            >
              <ShoppingBag size={22} />
              <span className="absolute -top-1 -right-1 bg-[#e9b13b] text-[#1a3d26] text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                {totalItems}
              </span>
            </button>
          </div>
        </div>
      </nav>

      {/* 3. Hero Section */}
      <section className="relative py-20 px-6 bg-gradient-to-br from-[#2d5e3b]/95 to-[#1a3d26]/95 text-white text-center overflow-hidden">
        {/* Background Decorative Graphic */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#e9b13b]/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#f4c85b] text-xs font-bold uppercase tracking-wider">
            🌱 Consumo Inteligente e Responsável
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            Produtos Sustentáveis que <br className="hidden sm:inline" /> Transformam o Mundo
          </h1>

          <p className="text-lg sm:text-xl text-gray-200 font-light max-w-2xl mx-auto leading-relaxed">
            Escolhas conscientes para um estilo de vida ecológico. Cada produto adquirido é um passo concreto para um futuro melhor.
          </p>

          <div className="pt-4">
            <a 
              href="#produtosGrid"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#e9b13b] hover:bg-[#f4c85b] text-[#1a3d26] font-extrabold rounded-full transition-all hover:scale-103 shadow-lg hover:shadow-[#e9b13b]/20"
            >
              <span>Explorar Catálogo</span>
              <ArrowDown size={18} />
            </a>
          </div>

          {/* Core Stats Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-12 max-w-3xl mx-auto">
            <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/10">
              <div className="text-3xl font-extrabold text-[#e9b13b] font-mono">+50mil</div>
              <div className="text-xs text-gray-300 font-semibold tracking-wide uppercase mt-1">Clientes Felizes</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/10">
              <div className="text-3xl font-extrabold text-[#e9b13b] font-mono">100%</div>
              <div className="text-xs text-gray-300 font-semibold tracking-wide uppercase mt-1">Material Reciclável</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/10">
              <div className="text-3xl font-extrabold text-[#e9b13b] font-mono">+200</div>
              <div className="text-xs text-gray-300 font-semibold tracking-wide uppercase mt-1">Produtos Eco-friendly</div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Filter and Grid Catalog */}
      <main id="produtosGrid" className="max-w-7xl mx-auto px-6 py-16 space-y-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1a1f1c] flex items-center gap-2">
              <ShoppingBag className="text-[#2d5e3b]" />
              Nossos Produtos Sustentáveis
            </h2>
            <p className="text-sm text-[#7a8d83] font-medium">Cada compra contribui para projetos de preservação ambiental.</p>
          </div>

          {/* Filtering buttons */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'Todos' },
              { id: 'casa', label: '🏠 Casa' },
              { id: 'higiene', label: '🧴 Higiene' },
              { id: 'cozinha', label: '🍽️ Cozinha' },
              { id: 'moda', label: '👕 Moda' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-sm ${
                  filter === cat.id
                    ? 'bg-[#2d5e3b] text-white'
                    : 'bg-white border border-[#e2e8e4] text-[#4a5d53] hover:bg-[#2d5e3b]/10'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Catalog Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => {
            const FallbackIcon = product.fallbackIcon;
            return (
              <div 
                key={product.id}
                className="bg-white border border-[#e2e8e4] rounded-2xl overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1 flex flex-col h-full"
              >
                {/* Product Image Frame */}
                <div className="relative h-64 bg-[#e8f3e5] overflow-hidden group">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover transform group-hover:scale-104 transition-transform duration-300"
                    loading="lazy"
                    onError={(e) => {
                      // Hide image if failed and fallback to beautiful custom icon
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  {/* Floating Eco Badge */}
                  <span className="absolute top-4 right-4 bg-[#e9b13b] text-[#1a3d26] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-md">
                    🌿 {product.badge}
                  </span>
                </div>

                {/* Product Specs */}
                <div className="p-6 flex flex-col flex-grow space-y-4">
                  <div className="space-y-1.5">
                    <span className="text-[10px] text-[#7a8d83] font-bold uppercase tracking-wider">
                      {product.category}
                    </span>
                    <h3 className="text-lg font-bold text-[#1a1f1c] leading-tight">
                      {product.name}
                    </h3>
                  </div>

                  <p className="text-[#4a5d53] text-sm leading-relaxed flex-grow">
                    {product.description}
                  </p>

                  <div className="flex items-center gap-1">
                    {renderStars(product.rating)}
                    <span className="text-xs text-[#7a8d83] font-medium ml-1">
                      ({product.reviews} avaliações)
                    </span>
                  </div>

                  {/* Price & Action button */}
                  <div className="flex items-center justify-between pt-4 border-t border-[#e2e8e4]">
                    <div>
                      <span className="text-2xl font-black text-[#2d5e3b] font-mono">
                        R$ {product.price.toFixed(2)}
                      </span>
                      <span className="block text-[10px] text-[#7a8d83] font-semibold uppercase">
                        à vista no PIX
                      </span>
                    </div>

                    <button
                      onClick={() => handleAddToCart(product.id)}
                      className="px-5 py-3 bg-[#2d5e3b] hover:bg-[#1a3d26] text-white font-extrabold rounded-xl text-xs transition-all shadow-md active:scale-95"
                    >
                      Adicionar
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* 5. Slides Cart Sidebar Overlay */}
      <AnimatePresence>
        {cartOpen && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50"
            />

            {/* Sidebar content */}
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.35 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white z-50 shadow-2xl flex flex-col h-screen"
            >
              {/* Cart Header */}
              <div className="p-6 border-b border-[#e2e8e4] bg-[#f8faf7] flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <ShoppingBag size={20} className="text-[#2d5e3b]" />
                  <h3 className="text-lg font-bold text-[#1a1f1c]">Seu Carrinho</h3>
                </div>
                <button 
                  onClick={() => setCartOpen(false)}
                  className="p-2 hover:bg-red-50 text-[#7a8d83] hover:text-red-500 rounded-full transition-all"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Cart Items List */}
              <div className="flex-grow overflow-y-auto p-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="py-16 text-center space-y-4 text-[#7a8d83]">
                    <ShoppingBag size={48} className="mx-auto opacity-30 text-[#4a5d53]" />
                    <div className="space-y-1">
                      <h4 className="font-bold text-[#1a1f1c]">Seu carrinho está vazio</h4>
                      <p className="text-xs">Explore nossa seleção ecológica para começar!</p>
                    </div>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div 
                      key={item.id}
                      className="flex items-center gap-4 py-4 border-b border-[#e2e8e4] last:border-none"
                    >
                      {/* Image frame */}
                      <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#e8f3e5] border border-[#e2e8e4] flex-shrink-0">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Description & Qty */}
                      <div className="flex-grow space-y-2">
                        <div className="text-sm font-bold text-[#1a1f1c] line-clamp-1">{item.name}</div>
                        <div className="text-xs text-[#7a8d83] font-semibold">R$ {item.price.toFixed(2)} cada</div>
                        
                        <div className="flex items-center gap-2.5">
                          <button 
                            onClick={() => handleUpdateQuantity(item.id, -1)}
                            className="w-6 h-6 rounded-full border border-[#e2e8e4] hover:border-[#2d5e3b] flex items-center justify-center text-xs font-bold transition-all hover:bg-gray-50"
                          >
                            <Minus size={10} />
                          </button>
                          <span className="text-sm font-bold font-mono">{item.quantity}</span>
                          <button 
                            onClick={() => handleUpdateQuantity(item.id, 1)}
                            className="w-6 h-6 rounded-full border border-[#e2e8e4] hover:border-[#2d5e3b] flex items-center justify-center text-xs font-bold transition-all hover:bg-gray-50"
                          >
                            <Plus size={10} />
                          </button>
                        </div>
                      </div>

                      {/* Total price for product row */}
                      <div className="text-right space-y-2 flex-shrink-0">
                        <div className="text-base font-bold text-[#2d5e3b] font-mono">
                          R$ {(item.price * item.quantity).toFixed(2)}
                        </div>
                        <button 
                          onClick={() => handleRemoveFromCart(item.id)}
                          className="p-1.5 hover:bg-red-50 text-red-400 hover:text-red-500 rounded-full transition-all"
                          title="Remover"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Cart Footer Checkout Actions */}
              <div className="p-6 border-t border-[#e2e8e4] bg-[#f8faf7] space-y-4">
                {/* Free shipping progress warning */}
                <div className={`p-3 rounded-xl text-xs font-medium text-center flex items-center justify-center gap-2 ${
                  hasFreeShipping ? 'bg-[#e8f3e5] text-[#2d5e3b]' : 'bg-amber-50 text-amber-800 border border-amber-200'
                }`}>
                  <Truck size={16} />
                  {hasFreeShipping ? (
                    <span><strong>Parabéns!</strong> Você ganhou Frete Grátis! 🎉</span>
                  ) : (
                    <span>Adicione mais <strong>R$ {remainingForFreeShipping.toFixed(2)}</strong> para obter frete grátis</span>
                  )}
                </div>

                <div className="flex justify-between items-baseline">
                  <span className="text-sm font-bold text-[#4a5d53]">Valor Total:</span>
                  <span className="text-2xl font-black text-[#2d5e3b] font-mono">
                    R$ {cartSubtotal.toFixed(2)}
                  </span>
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full py-4 bg-[#2d5e3b] hover:bg-[#1a3d26] text-white font-extrabold rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-[#2d5e3b]/10"
                >
                  <Lock size={16} />
                  <span>Finalizar Compra</span>
                </button>

                <button
                  onClick={() => setCartOpen(false)}
                  className="w-full py-3 bg-transparent text-[#2d5e3b] hover:underline font-bold text-sm"
                >
                  Continuar comprando
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 6. Dynamic Account Registry Modal */}
      <AnimatePresence>
        {clientModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setClientModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />

            {/* Modal Body */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-2xl z-10 space-y-6 mx-4"
            >
              <button 
                onClick={() => setClientModalOpen(false)}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors"
              >
                <X size={20} />
              </button>

              <div className="flex items-center gap-2.5">
                <UserCircle className="text-[#2d5e3b]" size={28} />
                <h2 className="text-xl font-bold text-[#1a1f1c]">Área de Cadastro de Entrega</h2>
              </div>

              <form onSubmit={handleSaveClient} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#4a5d53] uppercase tracking-wider">Nome Completo</label>
                  <input 
                    type="text" 
                    required
                    value={clientForm.name}
                    onChange={(e) => setClientForm({ ...clientForm, name: e.target.value })}
                    placeholder="Seu nome para entrega" 
                    className="w-full px-4 py-3 bg-gray-50 border border-[#e2e8e4] rounded-xl focus:outline-none focus:border-[#2d5e3b] text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#4a5d53] uppercase tracking-wider">E-mail</label>
                  <input 
                    type="email" 
                    required
                    value={clientForm.email}
                    onChange={(e) => setClientForm({ ...clientForm, email: e.target.value })}
                    placeholder="seu@email.com" 
                    className="w-full px-4 py-3 bg-gray-50 border border-[#e2e8e4] rounded-xl focus:outline-none focus:border-[#2d5e3b] text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#4a5d53] uppercase tracking-wider">Telefone</label>
                  <input 
                    type="tel" 
                    value={clientForm.phone}
                    onChange={(e) => setClientForm({ ...clientForm, phone: e.target.value })}
                    placeholder="(62) 99393-7731" 
                    className="w-full px-4 py-3 bg-gray-50 border border-[#e2e8e4] rounded-xl focus:outline-none focus:border-[#2d5e3b] text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#4a5d53] uppercase tracking-wider">Endereço de Entrega</label>
                  <input 
                    type="text" 
                    required
                    value={clientForm.address}
                    onChange={(e) => setClientForm({ ...clientForm, address: e.target.value })}
                    placeholder="Rua, número, bairro, cidade - UF" 
                    className="w-full px-4 py-3 bg-gray-50 border border-[#e2e8e4] rounded-xl focus:outline-none focus:border-[#2d5e3b] text-sm"
                  />
                </div>

                <button 
                  type="submit" 
                  className="w-full py-4 bg-[#2d5e3b] hover:bg-[#1a3d26] text-white font-extrabold rounded-xl text-sm transition-all flex items-center justify-center gap-2"
                >
                  <Save size={16} />
                  <span>Salvar Dados de Endereço</span>
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 7. Interactive Payment Modal */}
      <AnimatePresence>
        {paymentModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPaymentModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />

            {/* Modal Content */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-xl bg-white rounded-3xl p-6 sm:p-8 shadow-2xl z-10 space-y-6 mx-4"
            >
              <button 
                onClick={() => setPaymentModalOpen(false)}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors"
              >
                <X size={20} />
              </button>

              <div className="flex items-center gap-2.5">
                <CreditCard className="text-[#2d5e3b]" size={28} />
                <h2 className="text-xl font-bold text-[#1a1f1c]">Finalizar Pedido Ecológico</h2>
              </div>

              {/* Order summary container */}
              <div className="p-4 bg-[#f8faf7] rounded-xl border border-[#e2e8e4] space-y-3">
                <h4 className="text-xs font-bold text-[#4a5d53] uppercase tracking-wider flex items-center gap-1">
                  <CheckCircle2 size={14} className="text-[#2d5e3b]" />
                  Resumo do Pedido
                </h4>
                
                <div className="max-h-32 overflow-y-auto space-y-1.5 text-xs text-[#4a5d53]">
                  {cart.map(item => (
                    <div key={item.id} className="flex justify-between items-center">
                      <span>{item.name} <strong className="font-mono">x{item.quantity}</strong></span>
                      <span className="font-mono font-bold">R$ {(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-[#e2e8e4] pt-2 flex justify-between items-center font-bold text-sm text-[#1a1f1c]">
                  <span>Total Final:</span>
                  <span className="text-lg text-[#2d5e3b] font-mono">R$ {cartSubtotal.toFixed(2)}</span>
                </div>

                <div className="pt-2 text-[11px] text-[#4a5d53] flex items-center gap-1 border-t border-[#e2e8e4]/50">
                  <MapPin size={12} className="text-[#e9b13b] flex-shrink-0" />
                  <span className="truncate"><strong>Entrega para:</strong> {clientForm.name} - {clientForm.address}</span>
                </div>
              </div>

              {/* Payment Selector Options */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold text-[#4a5d53] uppercase tracking-wider">Escolha a Forma de Pagamento</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    onClick={() => setSelectedPayment('credit')}
                    className={`p-4 border-2 rounded-xl text-center transition-all space-y-2 focus:outline-none flex flex-col items-center justify-center ${
                      selectedPayment === 'credit'
                        ? 'border-[#2d5e3b] bg-[#2d5e3b]/5'
                        : 'border-[#e2e8e4] hover:border-gray-300 bg-white'
                    }`}
                  >
                    <CreditCard size={24} className="text-[#2d5e3b]" />
                    <div>
                      <div className="text-xs font-bold text-[#1a1f1c]">Cartão</div>
                      <span className="text-[9px] text-[#7a8d83] font-semibold">Até 12x</span>
                    </div>
                  </button>

                  <button
                    onClick={() => setSelectedPayment('pix')}
                    className={`p-4 border-2 rounded-xl text-center transition-all space-y-2 focus:outline-none flex flex-col items-center justify-center ${
                      selectedPayment === 'pix'
                        ? 'border-[#2d5e3b] bg-[#2d5e3b]/5'
                        : 'border-[#e2e8e4] hover:border-gray-300 bg-white'
                    }`}
                  >
                    <QrCode size={24} className="text-[#2d5e3b]" />
                    <div>
                      <div className="text-xs font-bold text-[#1a1f1c]">PIX</div>
                      <span className="text-[9px] text-[#7a8d83] font-semibold">Instantâneo</span>
                    </div>
                  </button>

                  <button
                    onClick={() => setSelectedPayment('boleto')}
                    className={`p-4 border-2 rounded-xl text-center transition-all space-y-2 focus:outline-none flex flex-col items-center justify-center ${
                      selectedPayment === 'boleto'
                        ? 'border-[#2d5e3b] bg-[#2d5e3b]/5'
                        : 'border-[#e2e8e4] hover:border-gray-300 bg-white'
                    }`}
                  >
                    <Barcode size={24} className="text-[#2d5e3b]" />
                    <div>
                      <div className="text-xs font-bold text-[#1a1f1c]">Boleto</div>
                      <span className="text-[9px] text-[#7a8d83] font-semibold">Vence em 3 dias</span>
                    </div>
                  </button>
                </div>
              </div>

              <button
                onClick={handleConfirmPayment}
                className="w-full py-4 bg-[#2d5e3b] hover:bg-[#1a3d26] text-white font-extrabold rounded-xl text-sm transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                <Lock size={16} />
                <span>Confirmar e Finalizar Pedido</span>
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 8. Elegant Toast Notification Banner */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className={`fixed bottom-6 right-6 z-50 px-5 py-4 rounded-xl shadow-xl flex items-center gap-2.5 max-w-sm text-sm text-white ${
              toast.type === 'success' ? 'bg-[#2d5e3b] border border-[#3d7a4f]' : 'bg-red-600 border border-red-700'
            }`}
          >
            {toast.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
            <span className="font-semibold">{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 9. Footer */}
      <footer className="max-w-7xl mx-auto px-6 mt-16 border-t border-[#e2e8e4] pt-12 space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h4 className="font-extrabold text-[#2d5e3b] flex items-center gap-1.5 text-base">
              <Sprout size={18} />
              EcoStore
            </h4>
            <p className="text-xs text-[#4a5d53] leading-relaxed">
              Sua loja de produtos sustentáveis preferida. Cuidando do planeta e da sua saúde, uma escolha de cada vez.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-bold text-[#1a1f1c] text-sm">Links Rápidos</h4>
            <ul className="text-xs text-[#4a5d53] space-y-2">
              <li><a href="#" className="hover:text-[#2d5e3b] transition-colors">Sobre Nós</a></li>
              <li><a href="#produtosGrid" className="hover:text-[#2d5e3b] transition-colors">Nossos Produtos</a></li>
              <li><a href="#" className="hover:text-[#2d5e3b] transition-colors">Impacto Verde</a></li>
              <li><a href="#" className="hover:text-[#2d5e3b] transition-colors">Blog Sustentável</a></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-bold text-[#1a1f1c] text-sm">Ajuda</h4>
            <ul className="text-xs text-[#4a5d53] space-y-2">
              <li><a href="#" className="hover:text-[#2d5e3b] transition-colors">Central de Ajuda</a></li>
              <li><a href="#" className="hover:text-[#2d5e3b] transition-colors">Política de Entrega</a></li>
              <li><a href="#" className="hover:text-[#2d5e3b] transition-colors">Trocas e Devoluções</a></li>
              <li><a href="#" className="hover:text-[#2d5e3b] transition-colors">Fale Conosco</a></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-bold text-[#1a1f1c] text-sm">Siga-nos</h4>
            <div className="flex gap-3">
              {[
                { icon: <Instagram size={18} />, href: '#' },
                { icon: <Facebook size={18} />, href: '#' },
                { icon: <Twitter size={18} />, href: '#' },
              ].map((item, index) => (
                <a 
                  key={index} 
                  href={item.href}
                  className="p-2 bg-white border border-[#e2e8e4] rounded-full text-[#4a5d53] hover:text-[#2d5e3b] hover:border-[#2d5e3b] transition-all"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-[#e2e8e4] py-6 text-center text-xs text-[#7a8d83] flex flex-col sm:flex-row justify-between items-center gap-2">
          <span>&copy; {new Date().getFullYear()} EcoStore. Todos os direitos reservados.</span>
          <span className="flex items-center gap-1">Feito com amor pelo planeta 🌍</span>
        </div>
      </footer>

    </div>
  );
}
