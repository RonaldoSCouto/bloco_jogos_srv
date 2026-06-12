-- EXECUTAR 1 DE CADA VEZ

-- 1. Create FUNCTION
CREATE OR REPLACE FUNCTION public.lastupdt_usuario()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$
BEGIN
    UPDATE lastupdt
    SET userid = NEW.userid
    WHERE usuario = NEW.atualizado;
    RETURN NEW;
END;
$function$
;


-- 2. Create the trigger
CREATE TRIGGER trg_lastupdt_usuario
AFTER UPDATE ON public.usuario
FOR EACH ROW
EXECUTE function lastupdt_usuario();