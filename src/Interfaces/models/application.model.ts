
enum EApplicationStatus{
    Pendente,
    Aprovado,
    Rejeitado
}

export interface IApplication{
    id:number,
    jobId:number,
    curriculumId:number,
    status:EApplicationStatus,
    createdAt:Date,
    updatedAt:Date
}