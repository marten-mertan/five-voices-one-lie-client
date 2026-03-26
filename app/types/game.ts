export interface IGameState {
  scene: string
  characters: ICharacter[]
  caseTruth: ICaseTruth

  selectedCharacterId: string | null

  history: {
    [characterId: string]: IResponse[]
  }
  lastMessage: string

  isLoading: boolean
}

export interface ICharacter {
  id: string
  name: string
  personality: string
  background: string
  appearance: string
  speechStyle: string
  isKiller: boolean
  alibi: string
  lieStyle: string
  image?: string
}

export interface ICaseTruth {
  killerId: string
}

export interface IResponse {
  input: string
  response: string
}
