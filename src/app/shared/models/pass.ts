export interface IPassenger {
    id: string;
    fullname: string;
    ckeckedIn: boolean;
    checkInDate: number | null;
    children: null | IpassChild[];
}

export interface IpassChild{
    name : string;
    age : number;
}

export interface IRes<T>{
    msg : string;
    data : T
}