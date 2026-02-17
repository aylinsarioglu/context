import axios from 'axios';
import {createContext, useEffect, useState} from 'react';

// Context API 

// Uygulamamızda birden fazla çok componentin ihtiyacı olan verileri bu componentlerden bğımsız olarak merkezi olarak bir hafızada yönetmeye yarar.

// Context yapısı içinde tuttuğumuz değerlere ve bu değerleri değiştiren fonksiyonlara projemizin her yerinden anında ulaşabiliyoruz.

// Context yapısı içinde tuttuğumuz componentler statelere direkt olarak erişebildiği için, gereksiz yere stateleri prop olarak göndermek (prop drilling) yapmak zorunda kalmayız ve kodumuz daha temiz olur.





// * 1.adım : Context yapısının temelini oluştur.

export const UserContext = createContext();

// * 2.adım: verileri componentlere aktaracak olan bir sağlayıcı(kapsayıcı) ve onun tutacağı verileri tanımlamalıyız.

// Provider bütün projemizi kapsayacağı için children yani alt elementler alabilmesi gerekir,bu sebepten prop olarak children'ı alıp return satırından geri döndürüyoruz.





export const UserProvider = ({children}) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // api'ya istek at
    axios
      .get('https://jsonplaceholder.typicode.com/users')
      // cevap başarılıysa gelen veriyi state'imize aktarıyoruz.

      .then(response => {
        setUsers(response.data);
        setLoading(false);
      })

      // hata alırsan yakala ve konsole bas
      .catch(err => {
        setError(err.message);
        setLoading(false);
      })

      .finally(()=>setLoading(false));

  }, []);




  // children olarak belirlenen bütün elementler UserContext'te tutulan bütüün statelere ve state güncelleyenen fonksiyonlara erişebilir.

  // Provider'ın value özelliği, alt elementlerin hangi statelere erişebileceğini belirler. 

  return (
    <UserContext.Provider value={{users,error,loading}}>
      {children}
    </UserContext.Provider>
  );
};
