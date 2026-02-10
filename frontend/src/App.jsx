import React from 'react'
import { NotesShareLanding } from './components/Notessharelanding'
import NotesPage from './components/NotesPage'
import ProfileSection from './components/ProfileSection'
import Footer from './components/Footer'
import FeaturesSection from './components/FeaturesSection'
import ContactSection from './components/ContactSection'
import PricingSection from './components/PricingSection'
import SignIn from './components/SignIn'
import SignUp from './components/SignUp'


const App = () => {
  return (
    <>
      <NotesShareLanding/>
      {/* <h1>Hello</h1> */}
      <FeaturesSection/>
      <NotesPage/>
      <ProfileSection/>
      <ContactSection/>
      <PricingSection/>
      {/* <SignIn/>
      <SignUp/>
   */}
      <Footer/>
    </>
  )
}

export default App
