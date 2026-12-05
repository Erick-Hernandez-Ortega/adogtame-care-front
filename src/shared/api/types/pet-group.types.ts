/** Just enough of a pet to head a list of its things. */
export interface NamedPet {
    id: string;
    name: string;
}

/** What was loaded for one pet, in a view across pets. */
export interface PetGroup<Data> {
    pet: NamedPet;
    data: Data;
}
