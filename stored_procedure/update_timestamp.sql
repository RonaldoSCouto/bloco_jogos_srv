// FUNÇÃO PARA ATUALIZAR O CAMPO ATUALIZADO AUTOMATICAMENTE

-- DROP FUNCTION public.update_timestamp();

CREATE OR REPLACE FUNCTION public.lastupdt_usuario()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$
BEGIN
    UPDATE public.lastupdate
    SET usuario = NEW.atualizado
    WHERE  userid = NEW.userid;
    RETURN NEW;
END;
$function$
;


// CRIA TRIGGER NA TABELA MODALIDADE PARA ATUALIZAR
// CAMPO ATUALIZADO A CADA UPDATE
create trigger trg_update_timestamp before
update
    on
    public.modalidade for each row execute function update_timestamp()