import { FavouriteView, HomeView, SearchView } from "../pages";
import CharacterDetails from "../pages/CharacterDetails";

export const AppRoutes = [
    {
        path: "",
        element: <HomeView />
    },
    {
        path: "/:id",
        element: <CharacterDetails />
    },
    {
        path: "/favourites",
        element: <FavouriteView />
    },
    {
        path: "/search/:term",
        element: <SearchView />
    },
]