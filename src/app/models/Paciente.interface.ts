export interface Paciente {
    data:       Data[];
    page:       number;
    pageSize:   number;
    totalCount: number;
    totalPages: number;
}

export interface Data {
    patientId:      number;
    documentType:   string;
    documentNumber: string;
    firstName:      string;
    lastName:       string;
    birthDate:      Date;
    phoneNumber:    string;
    email:          string;
    createdAt:      Date;
}
