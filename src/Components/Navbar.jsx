import GooeyNav from '../components/GooeyNav'



const Navbar = () => {
 const items = [
  { label: "Home", href: "#" },
  { label: "About", href: "#" },
  { label: "Contact", href: "#" },
];

    return (
 <div style={{ padding: '3px 50px', height: '300px', position: 'relative',width: '100%', display: 'flex', flexDirection: 'row-reverse' }}>
  <GooeyNav
    items={items}
    particleCount={15}
    particleDistances={[90, 10]}
    particleR={100}
    initialActiveIndex={0}
    animationTime={600}
    timeVariance={300}
    colors={[1, 2, 3, 1, 2, 3, 1, 4]}
  />
</div>
    );
};

export default Navbar;