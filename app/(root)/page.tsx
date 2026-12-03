import TotalBalanceBox from '@/components/TotalBalanceBox'
import HeaderBox from '@/components/HeaderBox'
import React from 'react'
import RightSideBar from '@/components/RightSideBar'


const Home = () => {
  const loggedIn = { firstName: 'Abdallah', lastNAme:'Mcirdi', email:'mcirdiabdallah02@gmail.com'}
  return (
    <section className="home">
      <div className="home-content">
        <HeaderBox 
         type="greeting"
         title="Welcome back"
         user={loggedIn.firstName || 'Guest'}
         subtext="Access and manage your bank accounts"
        />
        <TotalBalanceBox 
         accounts={[]}
         totalBanks={1}
         totalCurrentBalance={1234.56}
        />
        RECENT TRANSACTIONS
         </div>
      <RightSideBar user={loggedIn} transactions={[]} banks={[]} />
    </section>
  )
}

export default Home