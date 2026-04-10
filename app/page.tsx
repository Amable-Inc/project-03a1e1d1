export default function Home() {
  const heroes = [
    { id: 1, image: 'https://images.unsplash.com/photo-1635863138275-d9b33299680b?w=800&q=80' }, // Iron Man
    { id: 2, image: 'https://images.unsplash.com/photo-1608889335941-32ac5f2041b9?w=800&q=80' }, // Spider-Man
    { id: 3, image: 'https://images.unsplash.com/photo-1608889476561-6242cfdbf622?w=800&q=80' }, // Captain America
    { id: 4, image: 'https://images.unsplash.com/photo-1620336655052-b0ca5e0ceaf3?w=800&q=80' }, // Thor
    { id: 5, image: 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=800&q=80' }, // Hulk
    { id: 6, image: 'https://images.unsplash.com/photo-1608889825146-1d9f79d49efc?w=800&q=80' }, // Black Widow
    { id: 7, image: 'https://images.unsplash.com/photo-1608889825103-eb5ed706fc64?w=800&q=80' }, // Hawkeye
    { id: 8, image: 'https://images.unsplash.com/photo-1608889476518-738c9b1dcfe6?w=800&q=80' }, // Black Panther
    { id: 9, image: 'https://images.unsplash.com/photo-1608889825205-eebdb9fc5806?w=800&q=80' }, // Doctor Strange
    { id: 10, image: 'https://images.unsplash.com/photo-1608889825271-e700f5e8b4d3?w=800&q=80' }, // Ant-Man
    { id: 11, image: 'https://images.unsplash.com/photo-1611604548018-d56bbd85d681?w=800&q=80' }, // Scarlet Witch
    { id: 12, image: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?w=800&q=80' }, // Vision
    { id: 13, image: 'https://images.unsplash.com/photo-1608889634738-905b9b432238?w=800&q=80' }, // War Machine
    { id: 14, image: 'https://images.unsplash.com/photo-1608889634759-1f600183bc8e?w=800&q=80' }, // Winter Soldier
    { id: 15, image: 'https://images.unsplash.com/photo-1608889634841-5d1962b0f3e9?w=800&q=80' }, // Falcon
    { id: 16, image: 'https://images.unsplash.com/photo-1608889634911-9e4d5f4c4a3e?w=800&q=80' }, // Loki
    { id: 17, image: 'https://images.unsplash.com/photo-1611604548018-d56bbd85d681?w=800&q=80' }, // Captain Marvel
    { id: 18, image: 'https://images.unsplash.com/photo-1608889825271-e700f5e8b4d3?w=800&q=80' }, // Star-Lord
  ];

  return (
    <div className="min-h-screen bg-black p-4">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {heroes.map((hero) => (
          <div key={hero.id} className="aspect-[2/3] overflow-hidden rounded-lg">
            <img
              src={hero.image}
              alt=""
              className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
