import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { WishlistProvider } from './WishlistContext'
import UI from './WishlistUI'
import { AlertProvider } from './AlertContext'
import AlertUI from './AlertUI'
import { NotesProvider } from './NotesContext'
import NotesUI from './NotesUI'
import { PaginationProvider } from './PaginationContext'
import PaginationUI from './PaginationUI'
import { NavbarProvider } from './NavbarContext'
import NavbarUI from './NavbarUI'
import { FavoritesProvider } from './FavoritesContext'
import FavoriteUI from './FavoritesUI'
import { StepperProvider } from './StepperContext'
import StepperUI from './StepperUI'
import { FilterProvider } from './FliterContext'
import FilterUI from './FilterUI'
import { ChatContext, ChatProvider } from './ChatContext'
import ChatUI from './ChatUI'
import { FileProvider } from './FileContext'
import FileUI from './FileUI'




createRoot(document.getElementById('root')!).render(
  <StrictMode>
   <WishlistProvider>
   <AlertProvider>
   <NotesProvider>
   <PaginationProvider>
   <NavbarProvider>
   <FavoritesProvider>
    <StepperProvider>
   <FilterProvider>
   <ChatProvider>                   
   <FileProvider>
   <NavbarUI />                     
     <UI />
    <AlertUI />
  <NotesUI />
  <PaginationUI />
  <FavoriteUI />
  <StepperUI />
  <FilterUI />
   <ChatUI />
    <FileUI />
    </FileProvider>
   </ChatProvider>
 </FilterProvider>
 </StepperProvider>
  </FavoritesProvider>
  </NavbarProvider>
  </PaginationProvider>
 </NotesProvider>
 </AlertProvider>
  </WishlistProvider>
  </StrictMode>,
)
