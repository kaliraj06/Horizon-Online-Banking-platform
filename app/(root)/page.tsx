import HeaderBox from "@/components/HeaderBox";

const Home = () => {
   const loggedIn = {firstName : 'hardik'}
  return (
   
    <section className='home'>
      <div className='home-content'>
        <header className='home-header'>
          <HeaderBox
            type='greeting'
            title='welcome'
            user={loggedIn?.firstName}
            subtext = 'Access and manage your account and transaction efficiently.'
            
          />
        </header>
      </div>
      
    </section>
  );
}
export default Home