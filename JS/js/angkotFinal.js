//Construktor

function AngkotMedan(harga){

    this.supir = ["Reza", "Adam", "Aldi"],
    this.wilayah = ["Helvetia - Benteng", "Helvetia - Binjai", "Helvetia - Belawan"],
    this.harga = harga,
    this.penumpang = [],
    this.id = ["001", "002", "003"],

    this.tambahPenumpang = function(nama){
        if(this.penumpang.length === 0){
            this.penumpang.push(nama);
            return this.penumpang;
        }

        for(var i = 0 ; i < this.penumpang.length ; i++){
            if(this.penumpang[i] == undefined){
                this.penumpang[i] = nama;
                return this.penumpang;
            } else if(this.penumpang[i] == nama){
                alert(nama + " Sudah Bedarada Di dalam Angkot");
                return this.penumpang;
            }
        }

        this.penumpang.push(nama);
        return this.penumpang;
    },

    this.hapusPenumpang = function(nama, bayar){
        if(this.penumpang.length === 0){
            alert("Kursi Masi Kosong");
            return this.penumpang;
        }

        for(var i = 0 ; i < this.penumpang.length ; i++){
            if(this.penumpang[i] == nama){
                this.penumpang[i] = undefined;
                this.harga = this.harga + bayar;
                return this.penumpang;
            } else if(nama != this.penumpang[i]){
                alert(nama + " Tidak ada di dalam Angkot");
                return this.penumpang;
            }
        }

        return this.penumpang;
    },

    this.input = function(){
        return prompt(
          `=======================================\n#                        ANGKOT GRAND MRX MEDAN                   #\n=======================================
#    ID     #           Supir          #                   Trayek                  #
=======================================
#   ${this.id[0]}    #           ${this.supir[0]}          #          ${this.wilayah[0]}        #
#   ${this.id[1]}    #          ${this.supir[1]}         #            ${this.wilayah[1]}           #
#   ${this.id[2]}    #           ${this.supir[2]}           #          ${this.wilayah[2]}         #
=======================================`
        );
    }

    
}

var angkot = new AngkotMedan(0);
var angkot1 = new AngkotMedan(0);

function ProgramAngkot(){

    this.namaSupir = "",
    this.finlbangku = "";
    this.idsupir = "",
    this.tujuan = "",
    this.namaPengunjung = "",
    this.nama = [],
    this.pil = angkot.input(),
    this.cek = true,
    this.program = function(){
        if(this.pil == "" || this.pil.trim() == ""){
            return alert("Pilih Angkot Anda!");
        } else {
            switch (this.pil.trim().toLowerCase()) {
              case "1":
              case "01":
              case "001":
              case "reza":
              case "helvetia - benteng":
                
                while(this.cek == true){
                this.namaPengunjung = prompt("Input Nama Pengunjung!");
                this.nama = angkot1.tambahPenumpang(this.namaPengunjung);

                console.log("KURSI ANGKOT");
                console.log("==========================================");
                this.finlbangku = "";
                for(var i = 0 ; i < this.nama.length ; i++){
                    this.finlbangku+=this.nama[i]+ " | ";
                }
                console.log(this.finlbangku);
                console.log("==========================================");

                this.namaSupir = angkot1.supir[0];
                console.log(this.namaSupir);

                this.cek = false;
                this.cek = confirm("Input Ulang");
                console.clear();
            }


            break;

              case "2":
              case "02":
              case "002":
              case "adam":
              case "helvetia - binjai":
                this.namaSupir = angkot.supir[1];
                console.log(this.namaSupir);
                break;

              case "3":
              case "03":
              case "003":
              case "aldi":
              case "helvetia - belawan":
                this.namaSupir = angkot.supir[2];
                console.log(this.namaSupir);
                break;

            default :
                return alert("Sistem Eror!");
            }
        }
    }


}

var ayam = new ProgramAngkot();

ayam.program();