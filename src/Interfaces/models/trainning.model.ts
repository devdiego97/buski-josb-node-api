
enum ETrainningType{
  Bacharelado,Pos_Graduacao,Tecnologo,Curso_Livre,Curso_Tecnico,Bootcamp_Tecnico
}

export interface ITrainning{
    id:number,
    title:string,
    description:string,
    startDate:Date,
    previsionDate:Date | null,
    active:boolean,
    endDate:Date,
    curriculumId:number,
    trainningType:ETrainningType
}