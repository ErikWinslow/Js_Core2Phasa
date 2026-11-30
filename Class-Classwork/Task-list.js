class Tasks {
    #TaskId
    #TaskTitle
    #tasks = [] ;
    constructor (TaskId , TaskTitle , status = false) { // stex imaca vor amen kanchi jamanak nor zangvaca stexcvelu mtaceci ameninch pahem private
       if (typeof TaskTitle !== "string") {throw new Error("Title must be a non-empty string")}
        
       this.#TaskId = TaskId;
       this.#TaskTitle = TaskTitle.trim() ;

       if (this.#TaskTitle === "") {throw new Error("Title must be a non-empty string")}
       
       this.status = status ;
    }
    Task() {
       if (!Number.isInteger(this.#TaskId) || typeof this.status !== "boolean" || this.#TaskId < 0) {return false}

       this.#tasks.push({TaskId:this.#TaskId , Task:this.#TaskTitle , status : this.status}) ;

       return this.#tasks ;
    }
    ReturnIdAddedTask (TaskArray) {
        let returnId = TaskArray.find((element) => element.TaskId === this.#TaskId)?.TaskId ; 
        // sra masin googleci ))) ?.TaskId
        return returnId ;
    }
    TaskCompletedInId (Id) {
        
      let returnId = this.#tasks.find((element) => element.TaskId === Id)
      
      if (!returnId) {
        return false
      }

      returnId.status = true ;

      return returnId.status ;
    }
    DeleteTaskInId (Id) {
        let findindex = this.#tasks.findIndex(element => element.TaskId === Id) ;
  
         if (findindex < 0) return false ;

        this.#tasks.splice(findindex , 1 ) ;

        return true;
    }
    PendingList() {

        let PendList = this.#tasks.filter(element => element.status === false) ;
        
        let MapPendList = PendList.map(element => element.Task) ;

        return MapPendList ;
    }
    DoneList () {

        let DoneL = this.#tasks.filter(element => element.status === true) ;

        let MapPendList = DoneL.map(element => element.Task) ;

        return MapPendList;
    }
    Statistic () {
        let countTask = this.#tasks.length ;

        return countTask ;
    }
}

const tk = new Tasks(1, "Arnel kat") ;

tk.Task();
tk.Task();
tk.Task();

console.log(tk.PendingList());
console.log(tk.DoneList());

tk.TaskCompletedInId(1);

console.log(tk.PendingList());
console.log(tk.DoneList());

console.log(tk.Statistic())
