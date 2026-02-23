import MenuSection from '@/components/menu/menu-section'
import MenuHero from '@/components/menu/menu-hero'

const menuData = {
  tradicionais: [
    {
      name: 'Margherita',
      description: 'Molho de tomate, mussarela fresca, manjericão e azeite',
      price: 'R$ 45,00',
      image: 'https://www.foodandwine.com/thmb/7BpSJWDh1s-2M2ooRPHoy07apq4=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/mozzarella-pizza-margherita-FT-RECIPE0621-11fa41ceb1a5465d9036a23da87dd3d4.jpg',
    },
    {
      name: 'Calabresa',
      description: 'Calabresa fatiada, mussarela, cebola roxa e azeitonas pretas',
      price: 'R$ 46,00',
      image: 'https://c8.alamy.com/comp/2CNPR62/pizza-de-calabresa-brazilian-food-calabrese-sausage-pizza-with-mozzarella-cheese-onion-olives-and-tomato-sauce-traditional-pizza-in-brazil-it-is-2CNPR62.jpg',
    },
    {
      name: 'Portuguesa',
      description: 'Presunto, ovos, cebola, pimentão, azeitonas, mussarela e orégano',
      price: 'R$ 49,00',
      image: 'https://c8.alamy.com/comp/2GD7434/brazilian-portuguese-style-pizza-with-ham-egg-pepper-onion-mozzarella-top-view-2GD7434.jpg',
    },
    {
      name: 'Mussarela',
      description: 'Generosa camada de mussarela de primeira qualidade',
      price: 'R$ 42,00',
      image: 'https://www.inspiredtaste.net/wp-content/uploads/2023/08/Cheese-Pizza-2-1200.jpg',
    },
    {
      name: 'Napolitana',
      description: 'Molho de tomate, mussarela, rodelas de tomate, parmesão e orégano',
      price: 'R$ 47,00',
      image: 'https://thumbs.dreamstime.com/b/neapolitan-brazilian-pizza-mozzarella-cheese-tomato-slices-parmesan-cheese-oregano-wooden-background-brazil-238413432.jpg',
    },
  ],
  especiais: [
    {
      name: 'Quatro Queijos',
      description: 'Mussarela, provolone, gorgonzola e parmesão gratinado',
      price: 'R$ 52,00',
      image: 'https://thecheeseatlas.com/wp-content/uploads/2022/04/Classic-Quattro-Formaggi-Pizza-1.jpg',
      featured: true,
    },
    {
      name: 'Frango com Catupiry',
      description: 'Frango desfiado temperado com catupiry original cremoso',
      price: 'R$ 48,00',
      image: 'https://thumbs.dreamstime.com/z/chicken-pizza-catupiry-cheese-brazil-called-pizza-de-frango-com-catupiry-chicken-pizza-catupiry-cheese-277438397.jpg',
      featured: true,
    },
    {
      name: 'Pepperoni',
      description: 'Generosas fatias de pepperoni crocante sobre mussarela',
      price: 'R$ 50,00',
      image: 'https://www.allrecipes.com/thmb/iXKYAl17eIEnvhLtb4WxM7wKqTc=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/240376-homemade-pepperoni-pizza-Beauty-3x4-1-6ae54059c23348b3b9a703b6a3067a44.jpg',
      featured: true,
    },
    {
      name: 'Bacon Especial',
      description: 'Bacon crocante, mussarela, cebola caramelizada e cream cheese',
      price: 'R$ 51,00',
      image: 'https://www.thespruceeats.com/thmb/23NTwSODwjvMBSuc87GILHxD8t4=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/bacon-pizza-482053-hero-01-2f6c8ac218e54d16968e0dd8378cc1d4.jpg',
    },
    {
      name: 'Vegetariana',
      description: 'Pimentão, cebola, tomate, azeitonas, cogumelos e rúcula',
      price: 'R$ 46,00',
      image: 'https://www.shutterstock.com/shutterstock/photos/100072790/display_1500/stock-photo-vegetarian-pizza-with-tomatoes-bell-pepper-corn-olives-mushrooms-and-onion-isolated-100072790.jpg',
    },
  ],
  doces: [
    {
      name: 'Chocolate com Morango',
      description: 'Chocolate ao leite derretido com morangos frescos',
      price: 'R$ 38,00',
      image: 'https://www.homeruninnpizza.com/wp-content/uploads/2023/02/ChocolateCrust_MediaTextBlock.jpg',
    },
    {
      name: 'Banana com Canela',
      description: 'Banana caramelizada, canela, açúcar e leite condensado',
      price: 'R$ 36,00',
      image: 'https://spicysouthernkitchen.com/wp-content/uploads/bananas-foster-pizza-14-500x375.jpg',
    },
  ],
}

export default function MenuPage() {
  return (
    <div className="min-h-screen">
      <MenuHero />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        <MenuSection
          title="Pizzas Tradicionais"
          description="Os clássicos que você adora"
          pizzas={menuData.tradicionais}
        />
        
        <MenuSection
          title="Pizzas Especiais"
          description="Sabores exclusivos da casa"
          pizzas={menuData.especiais}
        />
        
        <MenuSection
          title="Pizzas Doces"
          description="Para finalizar com chave de ouro"
          pizzas={menuData.doces}
        />
      </div>
    </div>
  )
}
