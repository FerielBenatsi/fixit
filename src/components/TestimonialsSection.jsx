import React,{useState} from 'react'

function TestimonialsSection() {
    const [activeTab, setActiveTab] = useState('clients');
    const testimonialsData = {
        clients: [
          {
            name: "Sophie Martin",
            location: "Paris, France",
            text: "J'ai trouvé un plombier en moins d'une heure pour réparer ma fuite d'eau. Service exceptionnel !"
          },
          {
            name: "Thomas Leroy",
            location: "Lyon, France",
            text: "L'électricien que j'ai contacté était professionnel et a résolu mon problème rapidement."
          },
          {
          name: "Sophie Martin",
          location: "Paris, France",
          text: "J'ai trouvé un plombier en moins d'une heure pour réparer ma fuite d'eau. Service exceptionnel !"
        },
        {
          name: "Thomas Leroy",
          location: "Lyon, France",
          text: "L'électricien que j'ai contacté était professionnel et a résolu mon problème rapidement."
        }
        ],
        artisans: [
          {
            name: "Jean Dupont",
            location: "Plombier, Marseille",
            text: "Cette plateforme m'a permis de trouver régulièrement de nouveaux clients sérieux."
          },
          {
            name: "Amelie Bernard",
            location: "Électricienne, Toulouse",
            text: "Les clients sont bien informés et les demandes sont claires. Très satisfaite de la plateforme."
          },
          {
            name: "Jean Dupont",
            location: "Plombier, Marseille",
            text: "Cette plateforme m'a permis de trouver régulièrement de nouveaux clients sérieux."
          },
          {
            name: "Amelie Bernard",
            location: "Électricienne, Toulouse",
            text: "Les clients sont bien informés et les demandes sont claires. Très satisfaite de la plateforme."
          }
        ]}


  return (
 
    <section className=" bg-white mb-10">
    <div className="container  px-4">
      <div className="mb-8">
        <p className="text-blue-600 pl-6 font-bold">Ce que disent nos utilisateurs !</p>
        <h1 className="text-2xl pl-6 md:text-3xl font-bold mt-1">
          Découvrez les témoignages d'artisans et de clients.
        </h1>
      </div>

      <div className="flex justify-center mb-8">
        <div className="inline-flex bg-gray-100 p-1 rounded-lg">
          <button 
            onClick={() => setActiveTab('clients')}
            className={`px-6 py-2 rounded-md font-medium text-sm ${
              activeTab === 'clients' 
                ? 'bg-white shadow-sm text-gray-900' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Clients
          </button>
          <button 
            onClick={() => setActiveTab('artisans')}
            className={`px-6 py-2 rounded-md font-medium text-sm ${
              activeTab === 'artisans' 
                ? 'bg-white shadow-sm text-gray-900' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Artisans
          </button>
        </div>
      </div>

      <div className="space-y-4 max-w-3xl mx-auto">
        {testimonialsData[activeTab].map((testimonial, index) => (
          <div key={index} className="bg-white border border-gray-100 rounded-lg p-3 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-[#4375F2] font-medium">
                {testimonial.name.charAt(0)}
              </div>
              <div>
                <h4 className="font-medium">{testimonial.name}</h4>
                <p className="text-sm text-[#4375F2]">{testimonial.location}</p>
                <p className="mt-2 text-gray-600 text-sm">"{testimonial.text}"</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
  )
}

export default TestimonialsSection