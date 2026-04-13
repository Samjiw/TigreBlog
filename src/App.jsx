import './App.css'
import RBT from '/RBT.jpg'
import RBT1 from '/RBT1.jpg'
import RBT2 from '/RBT2.jpg'
import RBT3 from '/RBT3.jpg'
import RBT4 from '/RBT4.jpg'
import RBT5 from '/RBT5.jpg'
import RBT6 from '/RBT6.jpg'
import D1 from '/I1.jpg'
import D2 from '/D2.jpg'
import D3 from '/D3.jpg'
import { Card } from 'antd'
import { Analytics } from '@vercel/analytics/react'


function App() {
  return (
    <>
      <span className='x'>
        <p className='app'>
          Le Tigre Royale du Bengale
        </p>
      </span>
      <div style={{ backgroundImage: `url(${RBT})`, backgroundSize: 'cover', backgroundPosition: 'center', height: '300px', width: '99.5vw', marginLeft: '-17px', marginTop: '-20px' }}>
      </div>
      <div className='Text'>
        <br />
        <h2>Introduction</h2>
        <p>La biodiversité est la diversité du vivant sous toutes des formes. Elle englobe l’ensemble des espèces animales et plantaires, mais aussi la diversité des écosystèmes, et les différences génétiques au sein d’une même espèce. C’est un équilibre très fragile ou chaque élément est très important</p>
        <br />
        <Card className='Card' title={<h2>La Disparaissement</h2>}>
          <p>Les espèces suivant grâce à l’adaptation. Elles doivent trouver de la nourriture, se reproduire et s’adapter au climat. Elles périssent lorsqu’un changement survient trop rapidement et qu’elles ne peuvent pas répondre à leurs fondamentaux</p>
          <p>Elles disparaissent principalement à cause de l’activité humaine. Premièrement, on faire la déforestation pour l’agriculture ou le bois. Sans foret, ces animaux n’ont pas plus d’endroit pour vivre. La chasse illégale pour la viande ou le commerce de luxe est un autre problème </p>
          <br />
          <img src={D1} alt='Wasteland' className='Image' />
          <img src={D2} alt='Leopard' className='Image1' />
          <img src={D3} alt='Tigre Royal de Bengale' className='Image2' />
        </Card>
        <br />
        <br />
        <Card className="TigerCard" title={<h2>Les Tigres</h2>}>
          <p>Le Tigre Royal Du Bengale est un tigre qu’habite en Inde, Chine, Bangladesh, Bhutan, et Nepal. C’est l’animaux nationale d’Inde aussi. Avec un manteau orange couverte avec les sombres unique strippes, c’est une espèce en voie de disparition avec beaucoup de menace de chasse ou braconner illégal et la destruction d’habitat. </p>
          <p>Ces chats forts sont les deuxièmes plus grandes tigres dans le monde. Ils peuvent être 10.5 FT longue, et pesée 300 Kg ’s. Ils ont une espèce carnivore que chasse les animaux comme les verrats, les blaireaux, les buffles d’eau, les chèvres, les cerfs, les éléphantes, et les rhinocéros.  L’inde et perdre 97% de tigre population pendant la dernière centurie.</p>
          <br />
          <img src={RBT4} alt='Tigre Royal de Bengale' className='Image3' />
          <img src={RBT5} alt='Tigre Royal de Bengale' className='Image4' />
          <br />
        </Card>
        <br />
        <br />
        <Card className="Card" title={<h2>Les Menaces</h2>}>
          <p>Pendant les 30 dernières années, la population du tigre globale a diminué par 50%, avec moins de 4,000 dans le monde aujourd’hui. L’existence des tigres et menacée parce que le braconnage et le détruit de l’habitat.</p>
          <p>Ils sont chasse illégalement pour ils peau et os que sont utilisé dans le médecin Asienne traditionnelle. C’est l’un de plus dangereuse animaux d’Inde, et c’est un grand trophée pour les chasseurs de gibier.</p>
          <p>En plus, les Sundarbans sont un endroit premier pour les tigres. A cause d’une élévation du niveau de la mer, érosion côtière, et l’empiètement humain, les Sundarbans diminue. C’est diminué la population des proies de tigres.</p>
          <br />
          <img src={RBT1} alt='Tigre Royal de Bengale' className='Image' />
          <img src={RBT2} alt='Tigre Royal de Bengale' className='Image1' />
          <img src={RBT3} alt='Tigre Royal de Bengale' className='Image2' />
        </Card>
        <br />
        <br />
        <Card className="Card" title={<h2>Comment Protéger les Animaux en Voie de Disparaissaient?</h2>}>
          <bl>
            <li>Consommer de manière responsable → Acheter du bois local au lieu du bois tropical</li>
            <li>Protéger les habitats → Créer des parcs nationaux et des réserves naturelles</li>
            <li>Lutter contre le braconnage → Renforces les lois internationales sur le commerce des animaux</li>
            <li>Eduquer → Sensibiliser la population sur l’importance de chaque espèce</li>
          </bl>
        </Card>
        <br />
        <h2>Conclusion</h2>
        <p>L’homme dépend de la nature pour manger, respirer et se soigner. Par exemple, si les abeilles disparaissent, la pollinisation s’arrête et nous ne pourrons pas produire de fruits ou des légumes.</p>
        <p>Le lien entre la menace animale et la vie humaine est direct nous partageons le même écosystème. La destruction de la biodiversité animale est souvent le signe d’une dégradation de l’environnement. Par exemple, la déforestation que l’orang-outan aggrave aussi le réchauffement climatique, ce qui provoque des catastrophes naturelles. Protéger les animaux, c’est en réalité protéger l’humanité.</p>
      </div >

      <div className="Footer">
        <p>© 2026 Tigre Blog. Samarth Jiwarajka.</p>
      </div>
      <Analytics />
    </>
  )
}

export default App